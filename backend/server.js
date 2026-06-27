const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

// Database connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "threads_db"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        return;
    }
    console.log("Connected to MySQL database");
});

app.use(cors());
app.use(express.json());

// CREATE (Register User)
app.post('/users', (req, res) => {
    const { username, email, password } = req.body;
    const sql = "INSERT INTO users (username, email, password) VALUES (?, ?, ?)";
    db.query(sql, [username, email, password], (err, result) => {
        if (err) return res.send(err);
        res.send("User registered successfully");
    });
});

// READ (Login User)
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

// CREATE (Create Thread)
app.post('/threads', (req, res) => {
    const { user_id, content } = req.body;
    const sql = "INSERT INTO threads (user_id, content) VALUES (?, ?)";
    db.query(sql, [user_id, content], (err, result) => {
        if (err) return res.send(err);
        res.send("Thread created");
    });
});

// READ (Get Threads)
app.get('/threads', (req, res) => {
    const sql = "SELECT t.*, u.username FROM threads t JOIN users u ON t.user_id = u.id ORDER BY t.created_at DESC";
    db.query(sql, (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

// READ (Get User Likes)
app.get('/likes/:user_id', (req, res) => {
    const { user_id } = req.params;
    const sql = "SELECT thread_id FROM likes WHERE user_id = ?";
    db.query(sql, [user_id], (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

// CREATE (Like Thread)
app.post('/likes', (req, res) => {
    const { user_id, thread_id } = req.body;
    const sql = "INSERT INTO likes (user_id, thread_id) VALUES (?, ?)";
    db.query(sql, [user_id, thread_id], (err, result) => {
        if (err) return res.send(err);
        
        // Update likes count
        const updateSql = "UPDATE threads SET likes_count = likes_count + 1 WHERE id = ?";
        db.query(updateSql, [thread_id]);
        
        res.send("Thread liked");
    });
});

// READ (Search Users)
app.get('/users/search', (req, res) => {
    const { query } = req.query;
    const sql = "SELECT id, username, bio FROM users WHERE username LIKE ?";
    db.query(sql, [`%${query}%`], (err, result) => {
        if (err) return res.send(err);
        res.send(result);
    });
});

// CREATE (Add Comment)
app.post('/comments', (req, res) => {
    const { user_id, thread_id, content } = req.body;
    const sql = "INSERT INTO comments (user_id, thread_id, content) VALUES (?, ?, ?)";
    db.query(sql, [user_id, thread_id, content], (err, result) => {
        if (err) return res.send(err);
        res.send("Comment added");
    });
});

// DELETE (Remove Like)
app.delete('/likes', (req, res) => {
    const { user_id, thread_id } = req.body;
    const sql = "DELETE FROM likes WHERE user_id = ? AND thread_id = ?";
    db.query(sql, [user_id, thread_id], (err) => {
        if (err) return res.send(err);
        
        // Update likes count
        const updateSql = "UPDATE threads SET likes_count = likes_count - 1 WHERE id = ?";
        db.query(updateSql, [thread_id]);
        
        res.send("Like removed");
    });
});

// DELETE (Delete Thread)
app.delete('/threads/:id', (req, res) => {
    const sql = "DELETE FROM threads WHERE id = ?";
    db.query(sql, [req.params.id], (err) => {
        if (err) return res.send(err);
        res.send("Thread deleted");
    });
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000/");
});