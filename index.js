import 'dotenv/config';
import express from "express";
import bodyParser from "body-parser";
import pg from "pg";
import axios from "axios";

const app = express();
const port = 3000;

// 1. Database Connection Setup
const db = new pg.Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});
// db.connect();

// Middleware
app.use(bodyParser.urlencoded({ extended: true })); // Helps us read data from forms
app.use(express.static("public")); // Tells Express to look in 'public' for CSS/Images

// The Main Route (READ)
app.get("/", async (req, res) => {
  // 1. Get the sort choice from the URL (defaults to date_read)
  const sortBy = req.query.sort || "date_read";

  // 2. Decide the SQL order based on the choice
  let orderBy = "date_read DESC"; // Default
  if (sortBy === "rating") {
    orderBy = "rating DESC";
  } else if (sortBy === "title") {
    orderBy = "title ASC";
  }

  try {
    // 3. Use the dynamic orderBy in our query
    const result = await db.query(`SELECT * FROM books ORDER BY ${orderBy}`);
    res.render("index.ejs", { books: result.rows });
  } catch (err) {
    console.log(err);
    res.status(500).send("Database Error");
  }
});


// ROUTE: Add a new book
app.post("/add", async (req, res) => {
  const { title, isbn, rating, notes } = req.body;

  try {
    // We use $1, $2, etc. to prevent SQL Injection (Security!)
    await db.query(
      "INSERT INTO books (title, isbn, rating, notes) VALUES ($1, $2, $3, $4)",
      [title, isbn, rating, notes]
    );
    res.redirect("/"); // Refresh the page to see the new book
  } catch (err) {
    console.log(err);
    res.status(500).send("Error saving book.");
  }
});

app.post("/edit", async (req, res) => {
  const id = req.body.updatedId;
  const notes = req.body.updatedNotes;

  try {
    // We UPDATE the specific row where the ID matches
    await db.query("UPDATE books SET notes = $1 WHERE id = $2", [notes, id]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.status(500).send("Error updating note.");
  }
});

// ROUTE: Delete a book
app.post("/delete", async (req, res) => {
  const id = req.body.deleteId;

  try {
    await db.query("DELETE FROM books WHERE id = $1", [id]);
    res.redirect("/"); // Refresh to show it's gone
  } catch (err) {
    console.log(err);
    res.status(500).send("Error deleting book.");
  }
});

// Start the Server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
