import { useEffect, useState } from "react";

function NoteList({ refreshKey }) {
  const [notes, setNotes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editCategory_id, setEditCategory_id] = useState("");

  const fetchNotes = () => {
    fetch("http://localhost:5000/notes")
      .then((response) => response.json())
      .then((data) => setNotes(data));
  };
  useEffect(() => {
    fetchNotes();
  }, [refreshKey]);

  useEffect(() => {
    fetch("http://localhost:5000/categories")
      .then((response) => response.json())
      .then((data) => setCategories(data));
  }, [refreshKey]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch("http://localhost:5000/notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: title,
          content: content,
          categories_id: categoryId,
        }),
      });

      const data = await response.json();

      if (!data) {
        throw new Error(data.error);
      }

      //setNotes((prev) => [...prev, data]);
      fetchNotes();
      setTitle("");
      setContent("");
      setCategoryId("");
    } catch (error) {
      console.log(error.message);
    }
  };
  const handleDelete = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/notes/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error("Erreur lors de la suppréssion");
      }

      setNotes((prev) => prev.filter((note) => note.id !== id));
    } catch (error) {
      console.log(error.message);
    }
  };
  const handleEditClick = (note) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
    setEditCategory_id(note.categories_id);
  };

  const handleUpdate = async (id) => {
    try {
      const response = await fetch(`http://localhost:5000/notes/${id}}`, {
        method: "PUT",
        headers: { "content-Type": "application/json" },
        body: JSON.stringify({
          title: editTitle,
          content: editContent,
          categories_id: editCategory_id,
        }),
      });

      if (!response.ok) {
        throw new Error("Erreur de modification");
      }

      fetchNotes();
      setEditingId(null);
    } catch (error) {
      console.error(error.message);
    }
  };
  return (
    <div>
      <h1>Ajout Notes : </h1>
      <form onSubmit={handleSubmit}>
        <label>Titre :</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br />
        <label>Contenu :</label>
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <br />
        <label>Catégorie :</label>
        <select
          value={categoryId}
          onChange={(e) => setCategoryId(e.target.value)}
        >
          <option value="">-- Choisir une catégorie --</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.id}>
              {cat.name}
            </option>
          ))}
        </select>
        <br />
        <button type="submit">Ajouter</button>
      </form>

      <h2>Liste des notes : </h2>
      <ul>
        {notes.map((note) => (
          <li key={note.id}>
            {editingId === note.id ? (
              <>
                <label>Titre :</label>
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <br />
                <label>Contenu :</label>
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                />
                <br />
                <label>Catégorie :</label>
                <select
                  value={editCategory_id}
                  onChange={(e) => setEditCategory_id(e.target.value)}
                >
                  <option value="">-- Choisir une catégorie --</option>
                  {categories.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.name}
                    </option>
                  ))}
                </select>
                <br />
                <button onClick={() => handleUpdate(note.id)}>Valider</button>
                <button onClick={() => setEditingId(null)}>annuler</button>
              </>
            ) : (
              <>
                <strong>{note.title}</strong> - {note.content}{" "}
                <em>({note.category_name})</em>
                <button
                  onClick={() => {
                    handleEditClick(note);
                  }}
                >
                  Modifier
                </button>
              </>
            )}
            <button
              onClick={() => {
                handleDelete(note.id);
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
export default NoteList;
