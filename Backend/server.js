const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let items = [];
let idCounter = 1;

// Creating an item
app.post("/items", (req, res) => {
  const item = {
    id: idCounter++,
    name: req.body.name
  };

  items.push(item);
  res.status(201).json(item);
});

// Reading all items
app.get("/items", (req, res) => {
  res.json(items);
});

// Fetching single item
app.get("/items/:id", (req, res) => {
  const item = items.find(i => i.id == req.params.id);

  if (!item) {
    return res.status(404).json({ message: "Item not found" });
  }

  res.json(item);
});

// Updating an item
app.put("/items/:id", (req, res) => {
  const index = items.findIndex(i => i.id == req.params.id);

  if (index === -1) {
    return res.status(404).json({ message: "Item not found" });
  }

  items[index].name = req.body.name;

  res.json(items[index]);
});

// Deleting an item
app.delete("/items/:id", (req, res) => {
  items = items.filter(i => i.id != req.params.id);
  res.json({ message: "Item deleted" });
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});
