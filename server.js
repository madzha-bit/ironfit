//SETUP
const express = require("express");
const path = require("node:path");
const { Pool } = require("pg");

const app = express();
const db = new Pool({ connectionTimeoutMillis: 5000 }); // pg reads PG* settings from .env
db.on("error", (error) => console.error(error));

app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());

function cleanText(value) {
  if (typeof value !== "string" || value.includes("\0")) return "";
  return value.trim();
}

function positiveInteger(value) {
  return Number.isInteger(value) && value > 0 && value <= 2147483647;
}

function validVisitDate(value) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + "T00:00:00Z");
  if (Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== value) return false;
  const today = new Date().toLocaleDateString("sv-SE", { timeZone: "Asia/Almaty" });
  return value >= today;
}

function serverError(res, error) {
  console.error(error);
  res.status(500).json({ error: "Could not complete the request. Please try again later." });
}

//GET CLASSES
app.get("/api/classes", async (req, res) => {
  try {
    const result = await db.query("SELECT * FROM classes ORDER BY id");
    res.json(result.rows);
  } catch (error) {
    serverError(res, error);
  }
});

//CREATE CLASS
app.post("/api/classes", async (req, res) => {
  const { category, level, duration, price, image } = req.body ?? {};
  const name = cleanText(req.body?.name);
  const description = cleanText(req.body?.description);

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: "Enter a class name with 2 to 100 characters." });
  }
  if (!["strength", "cardio", "functional", "mobility"].includes(category)) {
    return res.status(400).json({ error: "Choose a class category." });
  }
  if (!["Beginner", "Intermediate", "Advanced", "All levels"].includes(level)) {
    return res.status(400).json({ error: "Choose a class level." });
  }
  if (!positiveInteger(duration) || !positiveInteger(price)) {
    return res.status(400).json({ error: "Duration and price must be positive whole numbers." });
  }
  if (typeof image !== "string" || !/^img\/img0([1-9]|10)\.jpg$/.test(image)) {
    return res.status(400).json({ error: "Choose a class photo from the list." });
  }
  if (!description || description.length > 500) {
    return res.status(400).json({ error: "Enter a description of up to 500 characters." });
  }

  try {
    const result = await db.query(
      "INSERT INTO classes (name, category, level, duration, price, image, description) " +
      "VALUES ($1, $2, $3, $4, $5, $6, $7) RETURNING *",
      [name, category, level, duration, price, image, description]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    serverError(res, error);
  }
});

//DELETE CLASS
app.delete("/api/classes/:id", async (req, res) => {
  const id = Number(req.params.id);
  if (!positiveInteger(id) || !/^\d+$/.test(req.params.id)) {
    return res.status(404).json({ error: "Class not found." });
  }
  try {
    const result = await db.query("DELETE FROM classes WHERE id = $1", [id]);
    if (result.rowCount === 0) {
      return res.status(404).json({ error: "Class not found." });
    }
    res.status(204).end();
  } catch (error) {
    serverError(res, error);
  }
});



app.post("/api/bookings", async (req, res) => {
  const name = cleanText(req.body?.name);
  const email = cleanText(req.body?.email);
  const { plan, date } = req.body ?? {};

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({ error: "Enter a name with 2 to 100 characters." });
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)*\.[a-z]{2,}$/i.test(email)) {
    return res.status(400).json({ error: "Enter an email like name@mail.kz." });
  }
  if (!["1 Month", "3 Months", "1 Year"].includes(plan)) {
    return res.status(400).json({ error: "Choose a membership plan." });
  }
  if (!validVisitDate(date)) {
    return res.status(400).json({ error: "Choose a valid visit date from today on." });
  }

  try {
    const result = await db.query(
      "INSERT INTO bookings (name, email, plan, visit_date) VALUES ($1, $2, $3, $4) RETURNING id",
      [name, email, plan, date]
    );
    res.status(201).json(result.rows[0]);
  } catch (error) {
    serverError(res, error);
  }
});

app.get("/api/bookings", async (req, res) => {
  try {
    const result = await db.query(
      "SELECT id, name, email, plan, to_char(visit_date, 'YYYY-MM-DD') AS date, created_at " +
      "FROM bookings ORDER BY id DESC"
    );
    res.set("Cache-Control", "no-store").json(result.rows);
  } catch (error) {
    serverError(res, error);
  }
});

// Invalid JSON never reaches a route handler.
app.use((error, req, res, next) => {
  if (error.status >= 400 && error.status < 500) {
    return res.status(400).json({ error: "Send a valid JSON request." });
  }
  serverError(res, error);
});

const port = process.env.PORT || 3000;
const host = process.env.PORT ? "0.0.0.0" : "127.0.0.1";

app.listen(port, host, () => {
  console.log("IronFit is running on port " + port);
});
