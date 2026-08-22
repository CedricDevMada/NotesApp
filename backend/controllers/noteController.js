const pool = require("../database/db");

const getAllNotes = async (req, res) => {
  try {
    const [rows] = await pool.query(
      `SELECT notes.id, notes.title, notes.content, notes.categories_id,categories.name AS category_name 
      FROM notes JOIN categories ON notes.categories_id = categories.id`,
    );

    res.status(200).json(rows);
  } catch (error) {
    console.error(error.message);
    res.status(500).json({ message: "Server Error" });
  }
};

const createNote = async (req, res) => {
  const { title, content, categories_id } = req.body;
  if (!title) {
    return res.status(400).json({ message: "veuillez renseigner le titre!" });
  }
  if (!content) {
    return res.status(400).json({ message: "veuillez renseigner le contenu!" });
  }
  if (!categories_id) {
    return res.status(400).json({ message: "Erreur de l'id categorie" });
  }
  try {
    const [result] = await pool.query(
      "INSERT INTO notes (title, content, categories_id) VALUES (?,?,?)",
      [title, content, categories_id],
    );
    res
      .status(201)
      .json({ id: result.insertId, title, content, categories_id });
  } catch (error) {
    console.error(error.message);
    res.status(500).send("Server Error");
  }
};

const deleteNote = async (req, res) => {
  const { id } = req.params;
  try {
    const [result] = await pool.query("DELETE FROM notes WHERE id = ?", [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Note not found" });
    }
    res.json({ message: "Note deleted successfully" });
  } catch (err) {
    console.error(err.message);
    res.status(500).send("Server Error");
  }
};

const updateNote = async (req, res) => {
  const { id } = req.params;
  const { title, content, categories_id } = req.body;

  if (!title) {
    return res.status(400).json({ error: "title is required" });
  }

  try {
    const [result] = await pool.query(
      "UPDATE notes SET title = ?, content = ?, categories_id = ? WHERE id = ?",
      [title, content, categories_id, id],
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Note not found" });
    }

    res.json({ id, title, content, categories_id });
  } catch (err) {
    console.error(err.message);
    res.status(500).send(err.message);
  }
};

module.exports = {
  getAllNotes,
  createNote,
  deleteNote,
  updateNote,
};
