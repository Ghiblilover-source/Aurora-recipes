# Aurora Recipes

A colourful, AI-powered recipe app built with React and the Anthropic API.

## Features

- 48 built-in recipes from 15+ world cuisines (works offline, no API key needed)
- AI-generated recipes via Claude when an API key is provided
- Search with suggestions dropdown
- Multi-select filters: categories, cuisines, and tags (Hot/Cold, Spicy, Healthy, Quick, etc.)
- Add your own recipes with a full form (ingredients, steps, tips)
- Favourites saved to local storage
- Recycle bin with restore support
- Cooking timer with visual countdown
- Export any recipe as a text file
- Fully responsive design

## Getting started

### Install dependencies

\`\`\`bash
npm install
\`\`\`

### Set up the API key (optional)

Copy the example env file and add your Anthropic API key for AI features:

\`\`\`bash
cp .env.example .env
\`\`\`

\`\`\`
ANTHROPIC_API_KEY=your-api-key-here
\`\`\`

Without an API key the app works fine with built-in recipes only.

### Run the app

\`\`\`bash
npm run dev
\`\`\`

This starts both the React frontend (http://localhost:5173) and the Express backend (http://localhost:3001).

## Tech stack

- React 19 + Vite
- Express backend (API proxy)
- Anthropic Claude API
- CSS with custom properties and animations
