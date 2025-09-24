const express = require('express');
const app = express();
const port = 3000;

app.use(express.json()); // To parse JSON body

// In-memory card collection
let cards = [];
let nextId = 1;

// Get all cards
app.get('/cards', (req, res) => {
  res.json(cards);
});

// Add new card
app.post('/cards', (req, res) => {
  const { suit, value } = req.body;
  const newCard = { id: nextId++, suit, value };
  cards.push(newCard);
  res.json(newCard);
});

// Get card by ID
app.get('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const card = cards.find(c => c.id === id);
  if (card) {
    res.json(card);
  } else {
    res.status(404).json({ message: 'Card not found' });
  }
});

// Delete card by ID
app.delete('/cards/:id', (req, res) => {
  const id = parseInt(req.params.id);
  cards = cards.filter(c => c.id !== id);
  res.json({ message: 'Card deleted successfully' });
});

// Start server
app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
