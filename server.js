const express = require('express');
const app = express();

app.use(express.json());

let items = [];
let idCounter = 1;

// GET /items - Read all items
app.get('/items', (req, res) => {
  res.json(items);
});

// POST /items - Create a new item
app.post('/items', (req, res) => {
  const newItem = { id: idCounter++, ...req.body };
  items.push(newItem);
  res.status(201).json(newItem);
});

// GET /items/:id - Read a single item
app.get('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const item = items.find(i => i.id === id);
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

// PUT /items/:id - Edit an item
app.put('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  items[index] = { id, ...req.body };
  res.json(items[index]);
});

// DELETE /items/:id - Delete an item
app.delete('/items/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = items.findIndex(i => i.id === id);
  if (index === -1) {
    return res.status(404).json({ error: 'Item not found' });
  }
  items.splice(index, 1);
  res.status(204).send();
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});