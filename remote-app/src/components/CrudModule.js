"use client";

import { useEffect, useState } from "react";

export default function CrudModule() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  const API_URL = "http://localhost:5000/items";

  // Fetch Items
  const fetchItems = async () => {
    const res = await fetch(API_URL);
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Adding an item
  const addItem = async () => {
    if (!name) return;

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    setName("");
    fetchItems();
  };

  // Deleting an item
  const deleteItem = async (id) => {
    await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
    });
    fetchItems();
  };

  // Updating an item
  const updateItem = async () => {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name }),
    });

    setEditId(null);
    setName("");
    fetchItems();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">CRUD Module</h2>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2 rounded text-black"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter item name"
        />
        {editId ? (
          <button
            onClick={updateItem}
            className="bg-green-500 text-white px-4 py-2 rounded"
          >
            Update
          </button>
        ) : (
          <button
            onClick={addItem}
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            Add
          </button>
        )}
      </div>

      <ul className="space-y-2">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex justify-between items-center border p-2 rounded"
          >
            {item.name}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setEditId(item.id);
                  setName(item.name);
                }}
                className="bg-yellow-400 px-2 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => deleteItem(item.id)}
                className="bg-red-500 text-white px-2 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
