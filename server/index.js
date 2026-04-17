import express from 'express';
import cors from 'cors';
import Anthropic from '@anthropic-ai/sdk';
import { config } from 'dotenv';

config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '20mb' }));

const apiKey = process.env.ANTHROPIC_API_KEY;
const aiAvailable = apiKey && apiKey !== 'your-api-key-here';

const anthropic = aiAvailable ? new Anthropic({ apiKey }) : null;

app.get('/api/status', (req, res) => {
  res.json({ aiAvailable });
});

app.post('/api/recipes', async (req, res) => {
  if (!anthropic) {
    return res.status(503).json({ error: 'AI not available — no API key configured' });
  }
  const { query, cuisines, categories, tags, diets, maxTime } = req.body;

  let prompt = 'Generate 6 food recipes';
  if (query) prompt += ` matching "${query}"`;
  if (cuisines && cuisines.length > 0) prompt += ` from ${cuisines.join(' or ')} cuisine`;
  if (categories && categories.length > 0) prompt += ` in the ${categories.join(' or ')} category`;
  if (tags && tags.length > 0) prompt += ` that are ${tags.join(' and ')}`;
  if (diets && diets.length > 0) prompt += `. IMPORTANT: all recipes MUST be ${diets.join(' and ')}`;
  if (maxTime) prompt += `. IMPORTANT: all recipes MUST have a total time of ${maxTime} minutes or less`;

  prompt += `. Return a JSON array of recipes. Each recipe must have these fields:
  - id (unique number)
  - title (string)
  - cuisine (country name string)
  - category (one of: Breakfast, Lunch, Dinner, Dessert, Snack, Soup, Salad, Appetizer, Cocktail, Smoothie, Hot Drink, Juice)
  - image_emoji (a single food emoji that represents the dish)
  - time (TOTAL time in minutes as a number, including prep, cooking, resting/chilling)
  - cookTime (ACTIVE cooking time in minutes as a number — only time on the stove/oven/etc)
  - difficulty (Easy, Medium, or Hard)
  - description (1-2 sentence description)
  - color (a vibrant hex color that matches the dish, e.g. #FF6B6B for tomato dishes)

  Return ONLY the JSON array, no other text.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].text;
    const recipes = extractJSON(text);
    res.json(recipes);
  } catch (error) {
    console.error('Error generating recipes:', error);
    res.status(500).json({ error: 'Failed to generate recipes' });
  }
});

app.post('/api/recipe-detail', async (req, res) => {
  if (!anthropic) {
    return res.status(503).json({ error: 'AI not available — no API key configured' });
  }
  const { title, cuisine, category } = req.body;

  const prompt = `Give me a detailed recipe for "${title}" (${cuisine} cuisine, ${category}).
  Return a JSON object with these fields:
  - title (string)
  - cuisine (country name string)
  - category (string)
  - image_emoji (a single food emoji that represents the dish)
  - time (TOTAL time in minutes as a number, including prep, cooking, resting/chilling)
  - cookTime (ACTIVE cooking time in minutes — only time on the stove/oven/etc)
  - servings (number)
  - difficulty (Easy, Medium, or Hard)
  - description (2-3 sentence description)
  - color (a vibrant hex color that matches the dish)
  - ingredients: an ARRAY OF GROUPS. Each group is { "group": "section name", "items": ["ingredient 1", "ingredient 2"] }. Group ingredients by recipe component (e.g. "For the dough", "For the sauce", "For the filling", "To serve"). If the recipe has only one component, use a single group like { "group": "Main", "items": [...] }. Within each group, list ingredients in the order they are used in the steps.
  - steps (array of strings, each a clear cooking step)
  - tips (array of 2-3 helpful cooking tips as strings)
  - nutrition (object with: calories, protein, carbs, fat, servingSize - nutritional values PER SERVING, all as strings like "450 kcal", "24g". servingSize is the approximate weight of one serving in grams, like "280g")

  Return ONLY the JSON object, no other text.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    });

    const text = message.content[0].text;
    const recipe = extractJSON(text);
    res.json(recipe);
  } catch (error) {
    console.error('Error generating recipe detail:', error);
    res.status(500).json({ error: 'Failed to generate recipe detail' });
  }
});

app.post('/api/fridge-scan', async (req, res) => {
  if (!anthropic) {
    return res.status(503).json({ error: 'AI not available — no API key configured' });
  }
  const { image, mediaType } = req.body;

  try {
    // Step 1: Identify ingredients from the image
    const identifyMsg = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{
        role: 'user',
        content: [
          { type: 'image', source: { type: 'base64', media_type: mediaType, data: image } },
          { type: 'text', text: 'Look at this image of food ingredients (fridge, pantry, counter, etc.). List ALL the ingredients you can identify. Return ONLY a JSON object with: { "ingredients": ["item1", "item2", ...] }. No other text.' },
        ],
      }],
    });

    const ingredientsData = extractJSON(identifyMsg.content[0].text);
    const ingredients = ingredientsData.ingredients;

    // Step 2: Generate recipes from those ingredients
    const recipeMsg = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      messages: [{
        role: 'user',
        content: `I have these ingredients available: ${ingredients.join(', ')}.

Generate 6 recipes I can make using mainly these ingredients (small common pantry staples like salt, pepper, oil, butter are OK to assume).

Return a JSON array of recipes. Each recipe must have these fields:
  - id (unique number)
  - title (string)
  - cuisine (country name string)
  - category (one of: Breakfast, Lunch, Dinner, Dessert, Snack, Soup, Salad, Appetizer, Cocktail, Smoothie, Hot Drink, Juice)
  - image_emoji (a single food emoji that represents the dish)
  - time (TOTAL time in minutes as a number, including prep, cooking, resting/chilling)
  - cookTime (ACTIVE cooking time in minutes — only time on the stove/oven/etc)
  - difficulty (Easy, Medium, or Hard)
  - description (1-2 sentence description)
  - color (a vibrant hex color that matches the dish)

Return ONLY the JSON array, no other text.`,
      }],
    });

    const recipes = extractJSON(recipeMsg.content[0].text);
    res.json({ ingredients, recipes });
  } catch (error) {
    console.error('Error scanning fridge:', error);
    res.status(500).json({ error: 'Failed to scan image' });
  }
});

app.post('/api/estimate-prices', async (req, res) => {
  if (!anthropic) {
    return res.status(503).json({ error: 'AI not available — no API key configured' });
  }
  const { items } = req.body;

  const prompt = `Estimate the price in Euros for each of these grocery items at a regular European supermarket. Return a JSON array where each entry has: { "name": "<exact name from input>", "price": "€X.XX" }. Be realistic and concise. Items:\n${items.map((i) => `- ${i}`).join('\n')}\n\nReturn ONLY the JSON array.`;

  try {
    const message = await anthropic.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 2048,
      messages: [{ role: 'user', content: prompt }],
    });
    const prices = extractJSON(message.content[0].text);
    res.json(prices);
  } catch (error) {
    console.error('Error estimating prices:', error);
    res.status(500).json({ error: 'Failed to estimate prices' });
  }
});

function extractJSON(text) {
  let cleaned = text.trim();
  // Strip markdown code fences if present
  cleaned = cleaned.replace(/^```(?:json)?\s*\n?/i, '').replace(/\n?```\s*$/i, '');
  return JSON.parse(cleaned);
}

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
