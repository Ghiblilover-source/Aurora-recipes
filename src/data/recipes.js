const HARDCODED_RECIPES = [
  // ===== ITALIAN =====
  {
    id: 1, title: 'Spaghetti Carbonara', cuisine: 'Italian', category: 'Dinner', image_emoji: '🍝', time: 25, cookTime: 15, servings: 4, difficulty: 'Medium',
    description: 'Creamy Roman pasta with eggs, pecorino, guanciale and black pepper.', color: '#FFE66D', tags: ['Hot', 'Comfort'], diet: ['Nut-Free'],
    ingredients: ['400g spaghetti', '200g guanciale or pancetta, diced', '4 large egg yolks', '2 whole eggs', '100g Pecorino Romano, finely grated', '50g Parmigiano-Reggiano, grated', 'Freshly cracked black pepper', 'Salt for pasta water'],
    steps: ['Bring a large pot of salted water to a boil and cook spaghetti until al dente.', 'While pasta cooks, fry guanciale in a large pan over medium heat until crispy and golden, about 5-7 minutes. Remove from heat.', 'In a bowl, whisk together egg yolks, whole eggs, both cheeses and plenty of black pepper.', 'Drain pasta, reserving 1 cup of pasta water. Add spaghetti to the guanciale pan (off heat).', 'Pour the egg mixture over the hot pasta and toss vigorously, adding splashes of pasta water until creamy and glossy.', 'Serve immediately with extra pecorino and black pepper on top.'],
    tips: ['Never add the egg mixture over direct heat or you will get scrambled eggs.', 'Use real guanciale for authentic flavour — pancetta is an acceptable substitute.', 'The heat of the pasta alone should cook the eggs into a silky sauce.'],
    nutrition: { calories: '520 kcal', protein: '24g', carbs: '58g', fat: '22g', servingSize: '280g' },
  },
  {
    id: 2, title: 'Margherita Pizza', cuisine: 'Italian', category: 'Dinner', image_emoji: '🍕', time: 30, cookTime: 12, servings: 2, difficulty: 'Medium',
    description: 'Classic Neapolitan pizza with fresh mozzarella, tomatoes and basil.', color: '#FF6B6B', tags: ['Hot', 'Comfort'], diet: ['Vegetarian', 'Nut-Free', 'Halal'],
    ingredients: [
      { group: 'For the dough', items: ['300g strong bread flour', '5g instant yeast', '1 tsp salt', '1 tsp sugar', '200ml warm water', '1 tbsp olive oil'] },
      { group: 'For the topping', items: ['200ml San Marzano tomato sauce', '250g fresh mozzarella, torn', 'Fresh basil leaves', 'Extra virgin olive oil for drizzling'] },
    ],
    steps: ['Mix flour, yeast, salt and sugar. Add warm water and olive oil, knead for 8-10 minutes until smooth and elastic.', 'Cover dough and let it rise in a warm place for 1 hour until doubled.', 'Preheat oven to the highest setting (250°C/480°F) with a baking sheet or pizza stone inside.', 'Divide dough in two. Stretch each piece into a thin round on a floured surface.', 'Spread tomato sauce over the base, leaving a 2cm border. Add torn mozzarella.', 'Slide onto the hot baking sheet and bake for 8-12 minutes until the crust is golden and cheese is bubbling.', 'Top with fresh basil and a drizzle of olive oil before serving.'],
    tips: ['The hotter the oven, the better the pizza — a pizza stone makes a big difference.', 'Let the dough come to room temperature before stretching for easier handling.', 'Less is more with toppings — do not overload or the base goes soggy.'],
    nutrition: { calories: '450 kcal', protein: '18g', carbs: '55g', fat: '16g', servingSize: '250g' },
  },
  {
    id: 3, title: 'Tiramisu', cuisine: 'Italian', category: 'Dessert', image_emoji: '🍰', time: 40, cookTime: 0, servings: 8, difficulty: 'Medium',
    description: 'Layered coffee-soaked ladyfingers with mascarpone cream and cocoa.', color: '#B45309', tags: ['Cold', 'Sweet'], diet: ['Vegetarian', 'Nut-Free'],
    ingredients: [
      { group: 'For the mascarpone cream', items: ['6 egg yolks', '150g caster sugar', '500g mascarpone cheese'] },
      { group: 'For the coffee soak', items: ['300ml strong espresso, cooled', '2 tbsp Marsala wine or coffee liqueur'] },
      { group: 'To assemble', items: ['300g Savoiardi ladyfinger biscuits', 'Unsweetened cocoa powder for dusting', 'Dark chocolate shavings (optional)'] },
    ],
    steps: ['Whisk egg yolks and sugar until thick, pale and ribbon-like, about 5 minutes.', 'Gently fold in the mascarpone until smooth — do not overmix.', 'Mix the cooled espresso with Marsala wine in a shallow dish.', 'Briefly dip each ladyfinger in the coffee mixture (do not soak) and arrange in a single layer in a dish.', 'Spread half the mascarpone cream over the ladyfingers. Repeat with another layer of dipped biscuits and cream.', 'Cover and refrigerate for at least 4 hours, ideally overnight.', 'Dust generously with cocoa powder and add chocolate shavings before serving.'],
    tips: ['The longer it chills, the better the flavours meld — overnight is ideal.', 'Dip the ladyfingers quickly, just 1-2 seconds per side, or they will fall apart.', 'Use the freshest eggs you can find since the yolks are not cooked.'],
    nutrition: { calories: '380 kcal', protein: '8g', carbs: '34g', fat: '24g', servingSize: '150g' },
  },
  {
    id: 4, title: 'Bruschetta', cuisine: 'Italian', category: 'Appetizer', image_emoji: '🥪', time: 15, cookTime: 5, servings: 4, difficulty: 'Easy',
    description: 'Grilled bread topped with fresh tomatoes, garlic, basil and olive oil.', color: '#FF6B6B', tags: ['Quick', 'Light'], diet: ['Vegan', 'Dairy-Free', 'Nut-Free', 'Halal'],
    ingredients: ['1 baguette or ciabatta, sliced 2cm thick', '4 ripe tomatoes, diced', '2 cloves garlic', 'Fresh basil, torn', '3 tbsp extra virgin olive oil', '1 tbsp balsamic vinegar', 'Salt and pepper to taste'],
    steps: ['Toast or grill the bread slices until golden and crisp on both sides.', 'Rub one side of each toast with a cut garlic clove while still warm.', 'Mix diced tomatoes with olive oil, balsamic vinegar, torn basil, salt and pepper.', 'Spoon the tomato mixture generously onto the garlic-rubbed toasts.', 'Serve immediately while the bread is still crunchy.'],
    tips: ['Use the ripest tomatoes you can find — they make all the difference.', 'Prepare the tomato mixture 15 minutes ahead so the flavours can mingle.', 'Serve immediately — bruschetta goes soggy if it sits too long.'],
    nutrition: { calories: '180 kcal', protein: '4g', carbs: '22g', fat: '9g', servingSize: '120g' },
  },

  // ===== JAPANESE =====
  {
    id: 5, title: 'Tonkotsu Ramen', cuisine: 'Japanese', category: 'Soup', image_emoji: '🍜', time: 45, cookTime: 30, servings: 2, difficulty: 'Hard',
    description: 'Rich pork bone broth ramen with chashu, soft egg and nori.', color: '#FB923C', tags: ['Hot', 'Comfort'], diet: ['Dairy-Free', 'Nut-Free'],
    ingredients: ['200g ramen noodles', '800ml tonkotsu (pork bone) broth', '200g pork belly, sliced', '2 soft-boiled eggs, halved', '2 sheets nori', '2 spring onions, sliced', '2 tbsp soy sauce', '1 tbsp mirin', '1 tsp sesame oil', 'Bamboo shoots and corn (optional)'],
    steps: ['Marinate sliced pork belly in soy sauce and mirin for 20 minutes, then sear in a hot pan until caramelised.', 'Bring the tonkotsu broth to a simmer and season with soy sauce, mirin and sesame oil.', 'Cook ramen noodles according to packet directions, drain well.', 'Divide noodles between two large bowls and ladle hot broth over them.', 'Top with seared pork, halved soft-boiled eggs, nori, spring onions and any extras.', 'Serve piping hot.'],
    tips: ['For the eggs, boil for exactly 6.5 minutes then ice-bath — this gives a perfect jammy yolk.', 'If making broth from scratch, simmer pork bones for 8-12 hours for milky richness.', 'Warm the bowls with hot water before serving to keep the ramen hot longer.'],
    nutrition: { calories: '580 kcal', protein: '32g', carbs: '52g', fat: '26g', servingSize: '550g' },
  },
  {
    id: 6, title: 'Salmon Sushi Rolls', cuisine: 'Japanese', category: 'Dinner', image_emoji: '🍣', time: 35, cookTime: 10, servings: 4, difficulty: 'Medium',
    description: 'Fresh salmon and avocado rolled in seasoned rice and nori.', color: '#FB923C', tags: ['Cold', 'Healthy', 'Light'], diet: ['Dairy-Free', 'Gluten-Free', 'Nut-Free', 'Halal'],
  },
  {
    id: 7, title: 'Miso Soup', cuisine: 'Japanese', category: 'Soup', image_emoji: '🍲', time: 10, cookTime: 5, servings: 4, difficulty: 'Easy',
    description: 'Light soup with dashi broth, miso paste, tofu and wakame seaweed.', color: '#B45309', tags: ['Hot', 'Quick', 'Healthy', 'Light'], diet: ['Vegan', 'Dairy-Free', 'Gluten-Free', 'Nut-Free', 'Halal', 'Low-Carb'],
    ingredients: ['800ml dashi stock (or water + dashi powder)', '3 tbsp white miso paste', '150g silken tofu, cubed', '1 tbsp dried wakame seaweed', '2 spring onions, finely sliced'],
    steps: ['Soak dried wakame in water for 5 minutes, then drain.', 'Bring dashi stock to a gentle simmer in a saucepan — do not boil.', 'Place miso paste in a ladle, submerge halfway and whisk it into the broth until dissolved.', 'Add tofu cubes and wakame, heat gently for 2 minutes.', 'Serve in bowls topped with sliced spring onions.'],
    tips: ['Never boil miso soup — boiling destroys the delicate flavour and beneficial probiotics.', 'White (shiro) miso is milder and sweeter; red (aka) miso is more intense.', 'Add the tofu gently so it does not break apart.'],
    nutrition: { calories: '65 kcal', protein: '5g', carbs: '6g', fat: '2g', servingSize: '250g' },
  },
  {
    id: 8, title: 'Matcha Latte', cuisine: 'Japanese', category: 'Hot Drink', image_emoji: '🍵', time: 5, cookTime: 3, servings: 1, difficulty: 'Easy',
    description: 'Creamy green tea latte whisked with steamed milk.', color: '#34D399', tags: ['Hot', 'Quick'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'],
    ingredients: ['2 tsp ceremonial grade matcha powder', '2 tbsp hot water (not boiling, about 80°C)', '250ml milk of choice', 'Honey or sugar to taste (optional)'],
    steps: ['Sift matcha powder into a bowl or cup to remove lumps.', 'Add the hot water and whisk vigorously with a bamboo whisk or small regular whisk until smooth and frothy.', 'Heat and froth the milk using a steamer, microwave or saucepan.', 'Pour the frothed milk over the matcha. Sweeten to taste if desired.'],
    tips: ['Use water at 80°C, not boiling — boiling water makes matcha bitter.', 'Sifting the matcha is essential to avoid clumps.', 'Ceremonial grade matcha has a smoother, less bitter taste than culinary grade.'],
    nutrition: { calories: '120 kcal', protein: '6g', carbs: '14g', fat: '4g', servingSize: '280g' },
  },

  // ===== MEXICAN =====
  {
    id: 9, title: 'Chicken Tacos', cuisine: 'Mexican', category: 'Dinner', image_emoji: '🌮', time: 25, cookTime: 12, servings: 4, difficulty: 'Easy',
    description: 'Seasoned chicken with fresh salsa, guacamole and lime in corn tortillas.', color: '#FFE66D', tags: ['Hot', 'Spicy', 'Quick'], diet: ['Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'],
    ingredients: ['500g chicken thigh fillets', '2 tsp cumin', '2 tsp smoked paprika', '1 tsp chilli powder', '2 cloves garlic, minced', 'Juice of 2 limes', '8 small corn tortillas', '1 avocado, sliced', 'Fresh coriander', 'Sour cream', 'Salsa of choice'],
    steps: ['Mix cumin, paprika, chilli powder, garlic, lime juice and a drizzle of oil. Coat the chicken and marinate for 10 minutes.', 'Cook chicken in a hot pan or grill for 5-6 minutes per side until charred and cooked through.', 'Rest the chicken for 3 minutes, then slice into strips.', 'Warm tortillas in a dry pan for 30 seconds each side.', 'Assemble tacos with chicken, avocado, coriander, salsa and a dollop of sour cream.', 'Squeeze extra lime over the top and serve.'],
    tips: ['Chicken thighs stay juicier than breasts — use thighs for the best tacos.', 'Char the tortillas slightly on an open flame for smoky flavour.', 'Marinate longer (up to 2 hours) for deeper flavour.'],
    nutrition: { calories: '420 kcal', protein: '34g', carbs: '32g', fat: '18g', servingSize: '320g' },
  },
  {
    id: 10, title: 'Guacamole', cuisine: 'Mexican', category: 'Appetizer', image_emoji: '🥑', time: 10, cookTime: 0, servings: 4, difficulty: 'Easy',
    description: 'Fresh avocado dip with lime, cilantro, onion and jalapeño.', color: '#34D399', tags: ['Cold', 'Quick', 'Healthy', 'Light'], diet: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal', 'Keto', 'Low-Carb'],
    ingredients: ['3 ripe avocados', 'Juice of 2 limes', '1/2 red onion, finely diced', '1 jalapeño, seeded and minced', '1/4 cup fresh coriander, chopped', '1 ripe tomato, diced', 'Salt to taste', 'Tortilla chips for serving'],
    steps: ['Cut avocados in half, remove pits. Scoop flesh into a bowl.', 'Mash with a fork to your preferred texture — chunky or smooth.', 'Add lime juice, red onion, jalapeño, coriander and tomato.', 'Mix gently, season with salt, taste and adjust.', 'Serve immediately with tortilla chips.'],
    tips: ['Press a piece of cling film directly onto the surface to prevent browning if not serving immediately.', 'The lime juice is not just for flavour — the acid slows the avocado from turning brown.', 'Leave one avocado pit in the bowl if storing — an old trick that actually works.'],
    nutrition: { calories: '160 kcal', protein: '2g', carbs: '9g', fat: '14g', servingSize: '120g' },
  },
  {
    id: 11, title: 'Churros', cuisine: 'Mexican', category: 'Dessert', image_emoji: '🍩', time: 30, cookTime: 15, servings: 6, difficulty: 'Medium',
    description: 'Crispy fried dough sticks coated in cinnamon sugar with chocolate sauce.', color: '#B45309', tags: ['Hot', 'Sweet', 'Comfort'], diet: ['Vegetarian', 'Nut-Free', 'Halal'],
  },
  {
    id: 12, title: 'Horchata', cuisine: 'Mexican', category: 'Juice', image_emoji: '🥤', time: 15, cookTime: 0, servings: 4, difficulty: 'Easy',
    description: 'Sweet rice milk drink flavoured with cinnamon and vanilla.', color: '#F5F5DC', tags: ['Cold', 'Sweet'], diet: ['Vegan', 'Dairy-Free', 'Gluten-Free', 'Nut-Free', 'Halal'],
  },

  // ===== INDIAN =====
  {
    id: 13, title: 'Chicken Tikka Masala', cuisine: 'Indian', category: 'Dinner', image_emoji: '🍛', time: 40, cookTime: 25, servings: 4, difficulty: 'Medium',
    description: 'Tender chicken in a rich, creamy spiced tomato sauce.', color: '#FB923C', tags: ['Hot', 'Spicy', 'Comfort'], diet: ['Gluten-Free', 'Nut-Free', 'Halal'],
    ingredients: ['600g chicken breast, cubed', '200g yogurt', '2 tbsp tikka masala paste', '1 large onion, diced', '3 cloves garlic, minced', '1 thumb ginger, grated', '400g tin chopped tomatoes', '200ml double cream', '1 tsp cumin', '1 tsp garam masala', '1 tsp turmeric', 'Fresh coriander', 'Basmati rice to serve'],
    steps: ['Marinate chicken in yogurt and 1 tbsp tikka paste for at least 20 minutes.', 'Cook marinated chicken in a hot pan until browned on all sides. Set aside.', 'In the same pan, soften onion for 5 minutes. Add garlic, ginger and all spices, cook for 1 minute.', 'Pour in tinned tomatoes and remaining tikka paste. Simmer for 15 minutes.', 'Stir in the cream and return the chicken to the sauce. Simmer for 10 more minutes until chicken is cooked through.', 'Garnish with fresh coriander and serve with fluffy basmati rice.'],
    tips: ['Marinate the chicken overnight in the fridge for the best flavour.', 'Use chicken thighs instead of breast for juicier results.', 'Add a tablespoon of butter at the end for restaurant-style richness.'],
    nutrition: { calories: '480 kcal', protein: '38g', carbs: '12g', fat: '30g', servingSize: '380g' },
  },
  {
    id: 14, title: 'Samosa', cuisine: 'Indian', category: 'Snack', image_emoji: '🥟', time: 45, cookTime: 20, servings: 8, difficulty: 'Medium',
    description: 'Crispy pastry filled with spiced potatoes and peas, deep-fried.', color: '#FFE66D', tags: ['Hot', 'Spicy'], diet: ['Vegetarian', 'Vegan', 'Dairy-Free', 'Nut-Free', 'Halal'],
  },
  {
    id: 15, title: 'Mango Lassi', cuisine: 'Indian', category: 'Smoothie', image_emoji: '🥤', time: 5, cookTime: 0, servings: 2, difficulty: 'Easy',
    description: 'Creamy yogurt smoothie blended with sweet mango and cardamom.', color: '#FB923C', tags: ['Cold', 'Sweet', 'Quick'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'],
    ingredients: ['1 large ripe mango, peeled and chopped (or 200g frozen mango)', '200g plain yogurt', '100ml milk', '2 tbsp honey or sugar', '1/4 tsp ground cardamom', 'Ice cubes', 'Pinch of saffron threads (optional)'],
    steps: ['Add mango, yogurt, milk, honey, cardamom and ice to a blender.', 'Blend on high until completely smooth and frothy.', 'Taste and adjust sweetness if needed.', 'Pour into tall glasses and serve chilled, with a pinch of saffron on top if desired.'],
    tips: ['Frozen mango makes this extra thick and cold without needing much ice.', 'Use full-fat yogurt for the creamiest lassi.', 'Alphonso mangoes are the gold standard, but any sweet ripe mango works.'],
    nutrition: { calories: '180 kcal', protein: '6g', carbs: '34g', fat: '3g', servingSize: '250g' },
  },
  {
    id: 16, title: 'Dal Lentil Soup', cuisine: 'Indian', category: 'Soup', image_emoji: '🍲', time: 35, cookTime: 25, servings: 4, difficulty: 'Easy',
    description: 'Comforting spiced red lentil soup with turmeric and cumin.', color: '#FFE66D', tags: ['Hot', 'Healthy', 'Comfort'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'],
    ingredients: ['250g red lentils, rinsed', '1 onion, diced', '3 cloves garlic, minced', '1 thumb ginger, grated', '1 tsp turmeric', '1 tsp cumin', '1 tsp garam masala', '400g tin chopped tomatoes', '800ml vegetable stock', '2 tbsp butter or ghee', 'Fresh coriander', 'Lemon juice', 'Salt to taste'],
    steps: ['Heat butter in a large pot. Soften onion for 5 minutes.', 'Add garlic, ginger, turmeric, cumin and garam masala. Cook for 1 minute until fragrant.', 'Add rinsed lentils, tinned tomatoes and vegetable stock. Stir well.', 'Bring to a boil, then reduce heat and simmer for 20-25 minutes until lentils are completely soft.', 'Stir through — the lentils will naturally break down into a thick, creamy soup.', 'Season with salt and lemon juice. Serve with fresh coriander and warm naan bread.'],
    tips: ['Red lentils do not need soaking and cook much faster than other varieties.', 'For extra richness, finish with a tadka — fry cumin seeds and dried chillies in butter and pour over the dal.', 'This freezes beautifully for up to 3 months.'],
    nutrition: { calories: '280 kcal', protein: '16g', carbs: '40g', fat: '6g', servingSize: '350g' },
  },

  // ===== THAI =====
  {
    id: 17, title: 'Pad Thai', cuisine: 'Thai', category: 'Dinner', image_emoji: '🍜', time: 25, cookTime: 8, servings: 2, difficulty: 'Medium',
    description: 'Stir-fried rice noodles with shrimp, peanuts, lime and tamarind sauce.', color: '#FB923C', tags: ['Hot', 'Quick'], diet: ['Dairy-Free', 'Gluten-Free'],
    ingredients: ['200g flat rice noodles', '200g prawns, peeled', '2 eggs', '100g bean sprouts', '3 spring onions, cut into 3cm pieces', '3 tbsp tamarind paste', '2 tbsp fish sauce', '1 tbsp sugar', '2 tbsp vegetable oil', '2 cloves garlic, minced', 'Crushed peanuts', 'Lime wedges', 'Fresh coriander'],
    steps: ['Soak rice noodles in warm water for 20 minutes until pliable, then drain.', 'Mix tamarind paste, fish sauce and sugar in a small bowl — this is your sauce.', 'Heat oil in a wok over high heat. Cook garlic and prawns for 2 minutes until pink.', 'Push prawns to the side, crack eggs into the wok and scramble.', 'Add drained noodles and the sauce. Toss everything together for 2-3 minutes.', 'Add bean sprouts and spring onions, toss for 30 seconds.', 'Serve topped with crushed peanuts, coriander and lime wedges.'],
    tips: ['Do not overcook the noodles — they should be chewy, not mushy.', 'High heat is essential — if your wok is not smoking hot, the pad thai will steam instead of fry.', 'Prep everything before you start cooking — it goes fast once the wok is hot.'],
    nutrition: { calories: '450 kcal', protein: '22g', carbs: '58g', fat: '14g', servingSize: '320g' },
  },
  {
    id: 18, title: 'Green Curry', cuisine: 'Thai', category: 'Dinner', image_emoji: '🥘', time: 30, cookTime: 20, servings: 4, difficulty: 'Medium',
    description: 'Aromatic coconut curry with green chillies, vegetables and Thai basil.', color: '#34D399', tags: ['Hot', 'Spicy'], diet: ['Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'],
  },
  {
    id: 19, title: 'Mango Sticky Rice', cuisine: 'Thai', category: 'Dessert', image_emoji: '🍚', time: 40, cookTime: 25, servings: 4, difficulty: 'Easy',
    description: 'Sweet sticky rice with fresh mango slices and coconut cream.', color: '#FFE66D', tags: ['Sweet'], diet: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'],
  },
  {
    id: 20, title: 'Thai Iced Tea', cuisine: 'Thai', category: 'Juice', image_emoji: '🧃', time: 10, cookTime: 5, servings: 2, difficulty: 'Easy',
    description: 'Strong brewed Thai tea with condensed milk poured over ice.', color: '#FB923C', tags: ['Cold', 'Sweet', 'Quick'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'],
    ingredients: ['4 tbsp Thai tea mix (Cha Tra Mue brand)', '500ml boiling water', '4 tbsp sweetened condensed milk', '2 tbsp evaporated milk', 'Ice cubes'],
    steps: ['Brew the Thai tea mix in boiling water for 5 minutes, then strain through a fine sieve or cloth.', 'Stir in condensed milk until dissolved. Let cool to room temperature.', 'Fill two tall glasses to the top with ice.', 'Pour the tea over ice, then top each glass with a drizzle of evaporated milk for the layered effect.'],
    tips: ['For the iconic orange colour, use authentic Thai tea mix — regular black tea will not look or taste the same.', 'Pour from a height for the beautiful layered look before stirring.', 'Adjust sweetness by adding more or less condensed milk.'],
    nutrition: { calories: '150 kcal', protein: '3g', carbs: '28g', fat: '4g', servingSize: '300g' },
  },

  // ===== FRENCH =====
  {
    id: 21, title: 'French Onion Soup', cuisine: 'French', category: 'Soup', image_emoji: '🍲', time: 50, cookTime: 50, servings: 4, difficulty: 'Medium',
    description: 'Caramelised onion soup topped with crusty bread and melted Gruyère.', color: '#B45309', tags: ['Hot', 'Comfort'], diet: ['Nut-Free', 'Halal'],
    ingredients: ['6 large onions, thinly sliced', '50g butter', '1 tbsp olive oil', '1 tsp sugar', '2 cloves garlic, minced', '150ml dry white wine', '1 litre beef stock', '1 bay leaf', '4 slices crusty bread', '200g Gruyère, grated', 'Salt and pepper', 'Fresh thyme'],
    steps: ['Melt butter with olive oil in a large pot over medium-low heat. Add sliced onions and a pinch of salt.', 'Cook onions slowly for 30-40 minutes, stirring occasionally, until deeply golden and caramelised. Add sugar halfway through.', 'Add garlic and cook for 1 minute. Pour in white wine and let it bubble for 2 minutes.', 'Add beef stock, bay leaf and thyme. Simmer for 15 minutes. Season with salt and pepper.', 'Ladle soup into oven-safe bowls. Place a bread slice on top and pile on Gruyère.', 'Grill under a hot broiler for 3-5 minutes until cheese is bubbling and golden.'],
    tips: ['Patience with the onions is everything — do not rush the caramelisation or they will burn.', 'Use a mix of onion varieties for more complex flavour.', 'The wine deglazes all the fond (browned bits) from the bottom of the pot — do not skip it.'],
    nutrition: { calories: '350 kcal', protein: '16g', carbs: '32g', fat: '18g', servingSize: '350g' },
  },
  {
    id: 22, title: 'Crème Brûlée', cuisine: 'French', category: 'Dessert', image_emoji: '🍮', time: 45, cookTime: 40, servings: 4, difficulty: 'Medium',
    description: 'Rich vanilla custard with a crispy caramelised sugar top.', color: '#FFE66D', tags: ['Sweet'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'],
  },
  {
    id: 23, title: 'Croissant', cuisine: 'French', category: 'Breakfast', image_emoji: '🥐', time: 90, cookTime: 20, servings: 8, difficulty: 'Hard',
    description: 'Flaky, buttery layered pastry — a French breakfast staple.', color: '#FFE66D', tags: ['Sweet', 'Comfort'], diet: ['Vegetarian', 'Nut-Free', 'Halal'],
  },
  {
    id: 24, title: 'Niçoise Salad', cuisine: 'French', category: 'Salad', image_emoji: '🥗', time: 20, cookTime: 10, servings: 2, difficulty: 'Easy',
    description: 'Fresh salad with tuna, green beans, olives, eggs and vinaigrette.', color: '#34D399', tags: ['Cold', 'Healthy', 'Light'], diet: ['Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'],
    ingredients: [
      { group: 'For the salad', items: ['2 tuna steaks (or 1 tin quality tuna)', '200g green beans, trimmed', '4 small potatoes, boiled and halved', '2 eggs, hard-boiled and quartered', '100g cherry tomatoes, halved', '50g Niçoise or Kalamata olives', '1 small red onion, thinly sliced', 'Lettuce leaves'] },
      { group: 'For the dressing', items: ['3 tbsp olive oil', '1 tbsp red wine vinegar', '1 tsp Dijon mustard', 'Salt and pepper'] },
    ],
    steps: ['Blanch green beans in boiling salted water for 3 minutes, then plunge into ice water. Drain.', 'If using fresh tuna, sear steaks 1-2 minutes per side in a hot pan (leave pink in the centre). Slice.', 'Whisk together olive oil, red wine vinegar, mustard, salt and pepper for the dressing.', 'Arrange lettuce on plates. Top with potatoes, green beans, tomatoes, eggs, olives and onion.', 'Place tuna on top, drizzle dressing over everything and serve.'],
    tips: ['This is an assembled salad — do not toss it. Each ingredient should be visible.', 'If using tinned tuna, choose olive oil packed for the best flavour.', 'Anchovies are traditional — add a few if you enjoy them.'],
    nutrition: { calories: '380 kcal', protein: '28g', carbs: '22g', fat: '20g', servingSize: '300g' },
  },

  // ===== KOREAN =====
  {
    id: 25, title: 'Bibimbap', cuisine: 'Korean', category: 'Dinner', image_emoji: '🍚', time: 30, cookTime: 20, servings: 2, difficulty: 'Medium',
    description: 'Mixed rice bowl with sautéed vegetables, beef, egg and gochujang.', color: '#FF6B6B', tags: ['Hot', 'Spicy', 'Healthy'], diet: ['Dairy-Free', 'Nut-Free', 'Gluten-Free'],
    ingredients: ['300g cooked short-grain rice', '150g beef mince or sliced sirloin', '1 carrot, julienned', '1 courgette, julienned', '100g spinach', '100g bean sprouts', '2 eggs', '2 tbsp gochujang paste', '2 tbsp soy sauce', '1 tbsp sesame oil', '1 tbsp vegetable oil', 'Sesame seeds', '1 clove garlic, minced'],
    steps: ['Season beef with 1 tbsp soy sauce, garlic and sesame oil. Cook in a hot pan until browned. Set aside.', 'Sauté each vegetable separately in a little oil with a pinch of salt — carrot, courgette, spinach, bean sprouts. Set each aside.', 'Fry eggs sunny-side up so the yolk stays runny.', 'Divide hot rice between two bowls. Arrange vegetables and beef in sections on top of the rice.', 'Place a fried egg in the centre of each bowl.', 'Serve with gochujang on the side. Mix everything together before eating.'],
    tips: ['The key is to cook each vegetable separately so they keep their individual flavours.', 'Use a hot stone bowl (dolsot) if you have one — it creates a crispy rice crust at the bottom.', 'The runny egg yolk acts as a sauce when mixed in.'],
    nutrition: { calories: '520 kcal', protein: '28g', carbs: '60g', fat: '18g', servingSize: '380g' },
  },
  {
    id: 26, title: 'Korean Fried Chicken', cuisine: 'Korean', category: 'Dinner', image_emoji: '🍗', time: 40, cookTime: 25, servings: 4, difficulty: 'Medium',
    description: 'Double-fried crispy chicken coated in sweet and spicy gochujang glaze.', color: '#FF6B6B', tags: ['Hot', 'Spicy', 'Comfort'], diet: ['Dairy-Free', 'Nut-Free', 'Halal'],
  },
  {
    id: 27, title: 'Kimchi Jjigae', cuisine: 'Korean', category: 'Soup', image_emoji: '🍲', time: 25, cookTime: 20, servings: 2, difficulty: 'Easy',
    description: 'Hearty stew with fermented kimchi, pork and soft tofu.', color: '#FF6B6B', tags: ['Hot', 'Spicy', 'Comfort'], diet: ['Dairy-Free', 'Gluten-Free', 'Nut-Free'],
  },

  // ===== GREEK =====
  {
    id: 28, title: 'Greek Salad', cuisine: 'Greek', category: 'Salad', image_emoji: '🥗', time: 10, cookTime: 0, servings: 4, difficulty: 'Easy',
    description: 'Fresh tomatoes, cucumber, red onion, olives and feta with olive oil.', color: '#34D399', tags: ['Cold', 'Quick', 'Healthy', 'Light'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal', 'Low-Carb', 'Keto'],
    ingredients: ['4 large ripe tomatoes, cut into chunks', '1 cucumber, thickly sliced', '1 red onion, thinly sliced', '100g Kalamata olives', '200g block feta cheese', '4 tbsp extra virgin olive oil', '1 tbsp red wine vinegar', '1 tsp dried oregano', 'Salt and pepper'],
    steps: ['Cut tomatoes into large chunks and cucumber into thick half-moons.', 'Arrange tomatoes, cucumber and red onion slices on a plate or shallow bowl.', 'Scatter olives over the vegetables.', 'Place the feta block on top in one piece (traditional style) or crumble it over.', 'Drizzle with olive oil and red wine vinegar. Sprinkle with oregano, salt and pepper.', 'Serve immediately with crusty bread to soak up the juices.'],
    tips: ['A real Greek salad has no lettuce — just ripe tomatoes, cucumber, onion, olives and feta.', 'Use the best quality feta you can find — it is the star of the dish.', 'Do not cut the vegetables too small — big rustic chunks are traditional.'],
    nutrition: { calories: '250 kcal', protein: '10g', carbs: '12g', fat: '20g', servingSize: '250g' },
  },
  { id: 29, title: 'Moussaka', cuisine: 'Greek', category: 'Dinner', image_emoji: '🥘', time: 60, cookTime: 50, servings: 6, difficulty: 'Hard', description: 'Layered eggplant, spiced meat sauce and creamy béchamel baked golden.', color: '#A78BFA', tags: ['Hot', 'Comfort'], diet: ['Nut-Free', 'Halal'] },

  // ===== CHINESE =====
  {
    id: 30, title: 'Kung Pao Chicken', cuisine: 'Chinese', category: 'Dinner', image_emoji: '🍗', time: 25, cookTime: 10, servings: 2, difficulty: 'Medium',
    description: 'Stir-fried chicken with peanuts, chillies and Sichuan pepper.', color: '#FF6B6B', tags: ['Hot', 'Spicy', 'Quick'], diet: ['Dairy-Free', 'Halal'],
    ingredients: [
      { group: 'For the sauce', items: ['2 tbsp soy sauce', '1 tbsp rice vinegar', '1 tbsp sugar', '1 tsp cornflour', '2 tbsp water'] },
      { group: 'For the stir-fry', items: ['400g chicken thigh, diced', '60g roasted peanuts', '8 dried red chillies', '1 tsp Sichuan peppercorns', '3 spring onions, cut into 2cm pieces', '2 cloves garlic, sliced', '1 thumb ginger, sliced', '2 tbsp vegetable oil'] },
    ],
    steps: ['Mix all sauce ingredients in a small bowl and set aside.', 'Heat oil in a wok over high heat. Add dried chillies and Sichuan peppercorns, stir for 30 seconds until fragrant.', 'Add diced chicken and stir-fry for 4-5 minutes until cooked through.', 'Add garlic and ginger, stir-fry for 30 seconds.', 'Pour in the sauce mixture and toss until everything is glossy and coated.', 'Add peanuts and spring onions, toss for 30 seconds more. Serve with steamed rice.'],
    tips: ['Cut the chicken into even-sized cubes so they cook at the same rate.', 'Toast the Sichuan peppercorns briefly — they create the signature numbing tingle.', 'Have all ingredients prepped and within reach before heating the wok.'],
    nutrition: { calories: '420 kcal', protein: '32g', carbs: '16g', fat: '26g', servingSize: '300g' },
  },
  { id: 31, title: 'Dim Sum Dumplings', cuisine: 'Chinese', category: 'Appetizer', image_emoji: '🥟', time: 35, cookTime: 15, servings: 4, difficulty: 'Medium', description: 'Steamed pork and shrimp dumplings with ginger soy dipping sauce.', color: '#F5F5DC', tags: ['Hot'], diet: ['Dairy-Free', 'Nut-Free'] },
  { id: 32, title: 'Bubble Tea', cuisine: 'Chinese', category: 'Smoothie', image_emoji: '🧋', time: 15, cookTime: 10, servings: 2, difficulty: 'Easy', description: 'Sweet milk tea with chewy tapioca pearls over ice.', color: '#B45309', tags: ['Cold', 'Sweet'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'] },

  // ===== MOROCCAN =====
  { id: 33, title: 'Chicken Tagine', cuisine: 'Moroccan', category: 'Dinner', image_emoji: '🥘', time: 55, cookTime: 45, servings: 4, difficulty: 'Medium', description: 'Slow-cooked chicken with preserved lemons, olives and warm spices.', color: '#FFE66D', tags: ['Hot', 'Spicy', 'Comfort'], diet: ['Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'] },
  {
    id: 34, title: 'Mint Tea', cuisine: 'Moroccan', category: 'Hot Drink', image_emoji: '🍵', time: 5, cookTime: 5, servings: 4, difficulty: 'Easy',
    description: 'Sweet green tea steeped with fresh mint leaves, poured from a height.', color: '#34D399', tags: ['Hot', 'Quick'], diet: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'],
    ingredients: ['2 tbsp Chinese gunpowder green tea', '1 large bunch fresh mint', '4 tbsp sugar (adjust to taste)', '1 litre boiling water'],
    steps: ['Add green tea to a teapot, pour a splash of boiling water, swirl and discard (this rinses the tea).', 'Add sugar and the bunch of fresh mint to the teapot.', 'Pour boiling water over and let steep for 3-4 minutes.', 'Pour into a glass from a height, then pour it back into the pot. Repeat 2-3 times to mix and create a froth.', 'Serve in small glasses with a sprig of fresh mint.'],
    tips: ['The pouring from a height is not just for show — it aerates the tea and improves the flavour.', 'Moroccan mint tea is traditionally very sweet — adjust to your taste.', 'Use spearmint specifically, not peppermint.'],
    nutrition: { calories: '45 kcal', protein: '0g', carbs: '12g', fat: '0g', servingSize: '240g' },
  },

  // ===== VIETNAMESE =====
  { id: 35, title: 'Pho', cuisine: 'Vietnamese', category: 'Soup', image_emoji: '🍜', time: 45, cookTime: 40, servings: 4, difficulty: 'Medium', description: 'Fragrant beef noodle soup with star anise, herbs and bean sprouts.', color: '#B45309', tags: ['Hot', 'Healthy'], diet: ['Dairy-Free', 'Gluten-Free', 'Nut-Free', 'Halal'] },
  {
    id: 36, title: 'Vietnamese Iced Coffee', cuisine: 'Vietnamese', category: 'Juice', image_emoji: '☕', time: 5, cookTime: 5, servings: 1, difficulty: 'Easy',
    description: 'Strong dark roast coffee with sweetened condensed milk over ice.', color: '#B45309', tags: ['Cold', 'Sweet', 'Quick'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'],
    ingredients: ['2 tbsp Vietnamese ground coffee (or strong dark roast)', '2-3 tbsp sweetened condensed milk', 'Boiling water', 'Ice cubes', 'A Vietnamese phin filter (or use a strong French press)'],
    steps: ['Add condensed milk to the bottom of a glass.', 'Place the phin filter on top of the glass, add coffee grounds and press down lightly.', 'Pour a small amount of boiling water to bloom the coffee for 20 seconds.', 'Fill the filter with boiling water and let it drip slowly through — this takes 4-5 minutes.', 'Remove the filter. Stir the coffee and condensed milk together.', 'Fill a second glass with ice and pour the coffee over it.'],
    tips: ['Vietnamese coffee is traditionally very strong — use a dark roast with chicory for authenticity.', 'The slow drip is essential to the flavour, so be patient.', 'Adjust the condensed milk — start with 2 tablespoons and add more if you like it sweeter.'],
    nutrition: { calories: '120 kcal', protein: '2g', carbs: '20g', fat: '3g', servingSize: '180g' },
  },

  // ===== BRAZILIAN =====
  {
    id: 37, title: 'Açaí Bowl', cuisine: 'Brazilian', category: 'Breakfast', image_emoji: '🫐', time: 10, cookTime: 0, servings: 2, difficulty: 'Easy',
    description: 'Thick frozen açaí smoothie topped with granola, banana and honey.', color: '#A78BFA', tags: ['Cold', 'Healthy', 'Sweet', 'Quick'], diet: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'],
    ingredients: ['200g frozen açaí pulp (2 packets)', '1 banana (half for blending, half for topping)', '100ml apple juice or coconut water', 'Granola', 'Sliced strawberries', 'Blueberries', 'Coconut flakes', 'Honey or agave drizzle', 'Chia seeds (optional)'],
    steps: ['Break frozen açaí packets into chunks and add to a blender with half a banana and apple juice.', 'Blend until thick and smooth — it should be the consistency of soft serve, not a liquid smoothie. Add minimal liquid.', 'Divide between two bowls.', 'Top with sliced banana, strawberries, blueberries, granola and coconut flakes.', 'Drizzle with honey and sprinkle chia seeds on top.'],
    tips: ['Keep the blend thick — if it is too runny, the toppings will sink.', 'Freeze banana slices beforehand for an even thicker texture.', 'Use a tamper or stop and stir if your blender struggles with the frozen açaí.'],
    nutrition: { calories: '280 kcal', protein: '4g', carbs: '52g', fat: '8g', servingSize: '280g' },
  },

  // ===== SPANISH =====
  {
    id: 38, title: 'Paella', cuisine: 'Spanish', category: 'Dinner', image_emoji: '🥘', time: 50, cookTime: 45, servings: 6, difficulty: 'Hard',
    description: 'Saffron-infused rice with seafood, chicken and vegetables from Valencia.', color: '#FFE66D', tags: ['Hot', 'Comfort'], diet: ['Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'],
  },
  {
    id: 39, title: 'Gazpacho', cuisine: 'Spanish', category: 'Soup', image_emoji: '🍅', time: 15, cookTime: 0, servings: 4, difficulty: 'Easy',
    description: 'Chilled tomato soup blended with cucumber, pepper and garlic.', color: '#FF6B6B', tags: ['Cold', 'Healthy', 'Quick', 'Light'], diet: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal', 'Low-Carb'],
    ingredients: ['1kg very ripe tomatoes, roughly chopped', '1 cucumber, peeled and chopped', '1 red pepper, chopped', '1 small red onion, chopped', '2 cloves garlic', '3 tbsp extra virgin olive oil', '2 tbsp sherry vinegar', '100ml cold water', 'Salt and pepper', 'Croutons and olive oil for serving'],
    steps: ['Combine tomatoes, cucumber, red pepper, onion and garlic in a blender.', 'Blend until completely smooth.', 'With the blender running, drizzle in olive oil and sherry vinegar.', 'Add cold water to reach your desired consistency. Season well with salt and pepper.', 'Strain through a sieve for a silky texture (optional).', 'Chill in the fridge for at least 1 hour. Serve cold with croutons and a drizzle of olive oil.'],
    tips: ['The riper and more flavourful the tomatoes, the better the gazpacho.', 'Chill overnight for the best flavour — gazpacho improves with time.', 'Serve in chilled bowls for maximum refreshment on hot days.'],
    nutrition: { calories: '120 kcal', protein: '3g', carbs: '14g', fat: '7g', servingSize: '280g' },
  },
  {
    id: 40, title: 'Sangria', cuisine: 'Spanish', category: 'Cocktail', image_emoji: '🍹', time: 10, cookTime: 0, servings: 6, difficulty: 'Easy',
    description: 'Red wine punch with chopped fruit, brandy and sparkling water.', color: '#A78BFA', tags: ['Cold', 'Sweet', 'Quick'], diet: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free'],
    ingredients: ['1 bottle red wine (Tempranillo or Garnacha)', '60ml brandy', '30ml orange liqueur', '2 tbsp sugar', '1 orange, sliced', '1 lemon, sliced', '1 apple, diced', '200ml sparkling water', 'Ice cubes', 'Fresh mint (optional)'],
    steps: ['In a large pitcher, combine red wine, brandy, orange liqueur and sugar. Stir until sugar dissolves.', 'Add sliced orange, lemon and diced apple.', 'Refrigerate for at least 2 hours (overnight is best) to let the flavours meld.', 'When ready to serve, add sparkling water and plenty of ice.', 'Pour into glasses, making sure to include some fruit in each glass.'],
    tips: ['Do not use expensive wine — a simple, fruity red works best.', 'The longer it sits with the fruit, the better it tastes.', 'Add the sparkling water just before serving to keep the fizz.'],
    nutrition: { calories: '180 kcal', protein: '0g', carbs: '18g', fat: '0g', servingSize: '200g' },
  },

  // ===== TURKISH =====
  { id: 41, title: 'Turkish Breakfast Plate', cuisine: 'Turkish', category: 'Breakfast', image_emoji: '🥞', time: 20, cookTime: 15, servings: 2, difficulty: 'Easy', description: 'Spread of eggs, cheeses, olives, tomatoes, honey and fresh bread.', color: '#34D399', tags: ['Hot', 'Comfort'], diet: ['Vegetarian', 'Nut-Free', 'Halal'] },
  { id: 42, title: 'Baklava', cuisine: 'Turkish', category: 'Dessert', image_emoji: '🍯', time: 60, cookTime: 45, servings: 12, difficulty: 'Hard', description: 'Layers of crispy phyllo pastry filled with chopped nuts and sweet syrup.', color: '#FFE66D', tags: ['Sweet'], diet: ['Vegetarian', 'Halal'] },

  // ===== ETHIOPIAN =====
  { id: 43, title: 'Doro Wat', cuisine: 'Ethiopian', category: 'Dinner', image_emoji: '🍛', time: 60, cookTime: 50, servings: 4, difficulty: 'Hard', description: 'Spicy chicken stew with berbere spice, hard-boiled eggs and injera.', color: '#FF6B6B', tags: ['Hot', 'Spicy', 'Comfort'], diet: ['Gluten-Free', 'Dairy-Free', 'Nut-Free', 'Halal'] },

  // ===== UNIVERSAL =====
  {
    id: 44, title: 'Avocado Toast', cuisine: 'Other', category: 'Breakfast', image_emoji: '🥑', time: 5, cookTime: 3, servings: 2, difficulty: 'Easy',
    description: 'Creamy smashed avocado on sourdough with chilli flakes and lemon.', color: '#34D399', tags: ['Quick', 'Healthy', 'Light'], diet: ['Vegan', 'Dairy-Free', 'Nut-Free', 'Halal'],
    ingredients: ['2 slices sourdough bread', '1 large ripe avocado', 'Juice of half a lemon', 'Red chilli flakes', 'Flaky sea salt', 'Extra virgin olive oil', 'Optional toppings: poached egg, cherry tomatoes, feta, seeds'],
    steps: ['Toast the sourdough until golden and crisp.', 'Cut the avocado in half, remove the pit and scoop the flesh into a bowl.', 'Mash with a fork, add lemon juice and a pinch of salt. Leave it slightly chunky.', 'Spread the avocado generously over the toast.', 'Finish with chilli flakes, flaky salt and a drizzle of olive oil. Add optional toppings.'],
    tips: ['The avocado must be perfectly ripe — it should give slightly when pressed.', 'A poached egg on top turns this from a snack into a full meal.', 'The lemon juice adds freshness and prevents the avocado browning.'],
    nutrition: { calories: '220 kcal', protein: '4g', carbs: '20g', fat: '15g', servingSize: '150g' },
  },
  {
    id: 45, title: 'Berry Smoothie', cuisine: 'Other', category: 'Smoothie', image_emoji: '🥤', time: 5, cookTime: 0, servings: 2, difficulty: 'Easy',
    description: 'Blended mixed berries with banana, yogurt and a splash of honey.', color: '#F472B6', tags: ['Cold', 'Healthy', 'Sweet', 'Quick'], diet: ['Vegetarian', 'Gluten-Free', 'Nut-Free', 'Halal'],
    ingredients: ['200g mixed frozen berries (strawberries, blueberries, raspberries)', '1 banana', '150g Greek yogurt', '200ml milk or oat milk', '1 tbsp honey', '1 tbsp chia seeds (optional)'],
    steps: ['Add frozen berries, banana, yogurt, milk and honey to a blender.', 'Blend on high until completely smooth and creamy.', 'Pour into glasses and top with chia seeds if desired.'],
    tips: ['Frozen berries make a thicker, colder smoothie — better than fresh with ice.', 'Use a frozen banana for an even creamier texture.', 'Add a handful of spinach for extra nutrition — you will not taste it.'],
    nutrition: { calories: '180 kcal', protein: '8g', carbs: '32g', fat: '3g', servingSize: '300g' },
  },
  {
    id: 46, title: 'Classic Mojito', cuisine: 'Other', category: 'Cocktail', image_emoji: '🍹', time: 5, cookTime: 0, servings: 1, difficulty: 'Easy',
    description: 'Refreshing cocktail with white rum, lime, mint, sugar and soda water.', color: '#34D399', tags: ['Cold', 'Quick'], diet: ['Vegan', 'Gluten-Free', 'Dairy-Free', 'Nut-Free'],
    ingredients: ['60ml white rum', '1 lime, cut into wedges', '10 fresh mint leaves', '2 tsp sugar', 'Soda water', 'Crushed ice'],
    steps: ['Place mint leaves and sugar in a glass. Muddle gently to release the mint oils — do not tear the leaves.', 'Squeeze lime wedges into the glass and drop them in.', 'Add rum and stir.', 'Fill the glass with crushed ice and top with soda water.', 'Stir gently, garnish with a mint sprig and serve with a straw.'],
    tips: ['Muddle gently — bruising the mint releases bitterness.', 'Crushed ice is essential — it dilutes and chills faster than cubes.', 'Use good white rum — it is the star of this simple drink.'],
    nutrition: { calories: '170 kcal', protein: '0g', carbs: '14g', fat: '0g', servingSize: '180g' },
  },
  {
    id: 47, title: 'Chocolate Chip Cookies', cuisine: 'Other', category: 'Dessert', image_emoji: '🍪', time: 25, cookTime: 12, servings: 24, difficulty: 'Easy',
    description: 'Chewy golden cookies loaded with melty chocolate chips.', color: '#B45309', tags: ['Sweet', 'Comfort'], diet: ['Vegetarian', 'Nut-Free', 'Halal'],
    ingredients: ['225g butter, softened', '150g brown sugar', '100g caster sugar', '2 eggs', '2 tsp vanilla extract', '350g plain flour', '1 tsp bicarbonate of soda', '1/2 tsp salt', '300g chocolate chips (mix of dark and milk)'],
    steps: ['Preheat oven to 180°C (350°F). Line baking trays with parchment paper.', 'Cream butter and both sugars until light and fluffy, about 3 minutes.', 'Beat in eggs one at a time, then add vanilla extract.', 'Mix flour, bicarbonate of soda and salt in a separate bowl. Fold into the wet mixture until just combined.', 'Fold in the chocolate chips. Do not overmix.', 'Scoop tablespoon-sized balls onto the trays, spacing them 5cm apart.', 'Bake for 10-12 minutes until the edges are golden but centres still look slightly underdone.', 'Let cool on the tray for 5 minutes (they continue to cook) before transferring to a wire rack.'],
    tips: ['Underbake slightly — the cookies firm up as they cool, giving you a chewy centre.', 'Chilling the dough for 30 minutes before baking gives thicker, chewier cookies.', 'Use a mix of chocolate chip sizes for the best melty pockets.'],
    nutrition: { calories: '180 kcal', protein: '2g', carbs: '24g', fat: '9g', servingSize: '30g' },
  },
  {
    id: 48, title: 'Caesar Salad', cuisine: 'Italian', category: 'Salad', image_emoji: '🥗', time: 15, cookTime: 0, servings: 2, difficulty: 'Easy',
    description: 'Crisp romaine with parmesan, croutons and creamy Caesar dressing.', color: '#34D399', tags: ['Cold', 'Quick', 'Light'], diet: ['Nut-Free'],
    ingredients: [
      { group: 'For the salad', items: ['1 large romaine lettuce, chopped', '50g parmesan, shaved', '100g croutons'] },
      { group: 'For the dressing', items: ['1 egg yolk', '2 anchovy fillets', '1 clove garlic', '1 tbsp lemon juice', '1 tsp Dijon mustard', '100ml olive oil', '2 tbsp parmesan (grated)', 'Salt and pepper'] },
    ],
    steps: ['Make the dressing: blend or whisk egg yolk, anchovies, garlic, lemon juice and mustard together.', 'Slowly drizzle in olive oil while whisking to emulsify into a thick, creamy dressing.', 'Stir in grated parmesan, season with salt and pepper.', 'Toss chopped romaine with enough dressing to coat every leaf.', 'Top with croutons and shaved parmesan. Serve immediately.'],
    tips: ['The anchovy is the secret — it adds umami depth without tasting fishy.', 'Homemade croutons are worth the effort — cube bread, toss in olive oil and bake until golden.', 'Add grilled chicken breast to turn this into a full meal.'],
    nutrition: { calories: '320 kcal', protein: '12g', carbs: '16g', fat: '24g', servingSize: '180g' },
  },
];

export default HARDCODED_RECIPES;
