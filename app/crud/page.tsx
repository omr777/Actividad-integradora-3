"use client";

import { useEffect, useState } from "react";

export default function CrudPage() {
  const [items, setItems] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState<number | null>(null);

  // Leer elementos
  const fetchItems = async () => {
    const res = await fetch("/api/items");
    const data = await res.json();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  // Crear elemento
  const createItem = async () => {
    await fetch("/api/items", {
      method: "POST",
      body: JSON.stringify({ name }),
    });
    setName("");
    fetchItems();
  };

  // Actualizar elemento
  const updateItem = async () => {
    await fetch("/api/items", {
      method: "PUT",
      body: JSON.stringify({ id: editId, name }),
    });
    setName("");
    setEditId(null);
    fetchItems();
  };

  // Eliminar elemento
  const deleteItem = async (id: number) => {
    await fetch("/api/items", {
      method: "DELETE",
      body: JSON.stringify({ id }),
    });
    fetchItems();
  };

  // Modo edición
  const selectToEdit = (item: any) => {
    setEditId(item.id);
    setName(item.name);
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">CRUD en Next.js</h1>

      <div className="flex gap-2 mb-4">
        <input
          className="border p-2"
          type="text"
          placeholder="Escribe un nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {editId ? (
          <button className="bg-yellow-500 text-white p-2" onClick={updateItem}>
            Actualizar
          </button>
        ) : (
          <button className="bg-green-600 text-white p-2" onClick={createItem}>
            Crear
          </button>
        )}
      </div>

      <ul className="space-y-2">
        {items.map((item: any) => (
          <li key={item.id} className="border p-3 flex justify-between">
            {item.name}
            <div className="flex gap-2">
              <button
                className="bg-blue-600 text-white px-2"
                onClick={() => selectToEdit(item)}
              >
                Editar
              </button>
              <button
                className="bg-red-600 text-white px-2"
                onClick={() => deleteItem(item.id)}
              >
                Eliminar
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
