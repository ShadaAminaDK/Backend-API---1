const express = require('express');
const { randomUUID } = require('crypto');

const app = express();
app.use(express.json());

// In-memory recipes array
const recipes = [];

// at the top you already have: const express = require('express'); const app = express();
app.get('/', (req, res) => {
  res.send('Recipe API is running');
});


// health
app.get('/health', (_req, res) => res.json({ status: 'ok' }));

// GET all recipes
app.get('/recipes', (_req, res) => {
  res.json(recipes);
});

// POST a recipe
app.post('/recipes', (req, res) => {
  const { title, ingredients, instructions, author } = req.body || {};

  // simple validation
  const valid =
    typeof title === 'string' && title.trim() &&
    Array.isArray(ingredients) && ingredients.length > 0 &&
    ingredients.every(x => typeof x === 'string' && x.trim()) &&
    typeof instructions === 'string' && instructions.trim();

  if (!valid) {
    return res.status(400).json({
      error: 'Invalid recipe. Required: title (string), ingredients (non-empty string[]), instructions (string).'
    });
  }

  const recipe = {
    id: randomUUID(),
    title: title.trim(),
    ingredients: ingredients.map(s => s.trim()),
    instructions: instructions.trim(),
    author: (author || 'anonymous').trim(),
    createdAt: new Date().toISOString()
  };
  recipes.push(recipe);
  res.status(201).json(recipe);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
  console.log(`Recipe API listening on http://localhost:${PORT}`);
});
