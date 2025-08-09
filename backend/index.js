const express = require("express");
const bodyParser = require("body-parser");
const { Pool } = require("pg");

const app = express();
app.use(bodyParser.json());

const pool = new Pool({
  user: "admin",
  host: "db",
  database: "blogdb",
  password: "admin123",
  port: 5432,
});

app.get("/", (req, res) => {
  res.send("Welcome to Blog App API , mohamed essam");
});

app.get("/posts", async (req, res) => {
  const result = await pool.query("SELECT * FROM posts");
  res.json(result.rows);
});

app.post("/posts", async (req, res) => {
  const { title, content } = req.body;
  await pool.query("INSERT INTO posts (title, content) VALUES ($1, $2)", [
    title,
    content,
  ]);
  res.send("Post added!");
});

app.listen(3000, () => console.log("Backend running on port 3000"));
