import { useEffect, useState } from "react";

function CategoryList({ onCategoryChange }) {
  const [categories, setCategories] = useState([]);
  const [newCategoryName, setNewCategoryName] = useState("");
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editName, setEditName] = useState("");

  useEffect(() => {
    fetch("http://localhost:5000/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/categories", {
        method: "POST",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({ name: newCategoryName }),
      });

      const data = await response.json();

      if (!data) {
        throw new Error(data.error);
      }

      console.log("categorie ajouter", data);
      setCategories((prev) => [...prev, data]);
      onCategoryChange();
      setNewCategoryName("");
    } catch (error) {
      setError(error.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/categories/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la suppréssion");
      }

      setCategories((prev) => prev.filter((categorie) => categorie.id !== id));
      onCategoryChange();
    } catch (error) {
      console.log(error.message);
    }
  };

  const handleEditClick = (categorie) => {
    setEditingId(categorie.id);
    setEditName(categorie.name);
  };

  const handleUpdate = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/categories/${id}}`, {
        method: "PUT",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({ name: editName }),
      });

      if (!response.ok) {
        throw new Error("Erreur de modification");
      }

      setCategories((prev) =>
        prev.map((categorie) =>
          categorie.id === id ? { ...categorie, name: editName } : categorie,
        ),
      );
      setEditingId(null);
      onCategoryChange();
    } catch (error) {
      console.error(error.message);
    }
  };

  return (
    <div>
      <h1>Ajouter une nouvelle categorie :</h1>
      {error && <p style={{ color: "red" }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <label>Categorie :</label>
        <input
          type="text"
          value={newCategoryName}
          onChange={(e) => setNewCategoryName(e.target.value)}
        />
        <button type="submit">Ajouter</button>
      </form>
      <h2>Catégories :</h2>
      <ul>
        {categories.map((categorie) => (
          <li key={categorie.id}>
            {editingId === categorie.id ? (
              <>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                />
                <button onClick={() => handleUpdate(categorie.id)}>
                  Valider
                </button>
                <button onClick={() => setEditingId(null)}>annuler</button>
              </>
            ) : (
              <>
                {categorie.name}{" "}
                <button
                  onClick={() => {
                    handleEditClick(categorie);
                  }}
                >
                  Modifier
                </button>
              </>
            )}

            <button
              onClick={() => {
                handleDelete(categorie.id);
              }}
            >
              Supprimer
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CategoryList;
