const db = require("../db");

// Get all todos (with optional search)
exports.getTodos = (req, res) => {
  const search = req.query.search || "";
  const query = `
    SELECT * FROM todos 
    WHERE title LIKE ? OR description LIKE ?`;
  db.query(query, [`%${search}%`, `%${search}%`], (err, results) => {
    if (err) return res.status(500).send(err);
    res.json(results);
  });
};

// Create new todo
exports.createTodo = (req, res) => {
  const { title, description, status } = req.body;
  const query = "INSERT INTO todos (title, description, status) VALUES (?, ?, ?)";
  db.query(query, [title, description, status], (err, result) => {
    if (err) return res.status(500).send(err);
    res.json({ id: result.insertId, title, description, status });
  });
};

// Update todo (Edit functionality)
exports.updateTodo = (req, res) => {
  const { id } = req.params;
  const { title, description, status } = req.body;

  if (!title || !description || !status) {
    return res.status(400).json({ message: "All fields are required" });
  }

  const query = "UPDATE todos SET title=?, description=?, status=? WHERE id=?";
  db.query(query, [title, description, status, id], (err, result) => {
    if (err) return res.status(500).send(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ id, title, description, status });
  });
};

// Delete todo
exports.deleteTodo = (req, res) => {
  const { id } = req.params;
  const query = "DELETE FROM todos WHERE id=?";
  db.query(query, [id], (err, result) => {
    if (err) return res.status(500).send(err);

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: "Todo not found" });
    }

    res.json({ message: "Deleted successfully" });
  });
};
