const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "epms"
});

db.connect(err => {
  if (err) console.log(err);
  else console.log("DB connected");
});

app.post("/staff", (req, res) => {
  db.query(
    "INSERT INTO staff (name, department, role, salary, hire_date) VALUES (?, ?, ?, ?, ?)",
    [req.body.name, req.body.department, req.body.role, req.body.salary, req.body.hire_date],
    (err) => res.send(err || "Added")
  );
});

app.get("/staff", (req, res) => {
  db.query("SELECT * FROM staff", (err, data) => {
    res.send(err || data);
  });
});

app.get("/staff/:id", (req, res) => {
  db.query(
    "SELECT * FROM staff WHERE id=?",
    [req.params.id],
    (err, data) => res.send(err || data[0])
  );
});

app.put("/staff/:id", (req, res) => {
  db.query(
    "UPDATE staff SET name=?, department=?, role=?, salary=?, hire_date=? WHERE id=?",
    [
      req.body.name,
      req.body.department,
      req.body.role,
      req.body.salary,
      req.body.hire_date,
      req.params.id
    ],
    (err) => res.send(err || "Updated")
  );
});

app.delete("/staff/:id", (req, res) => {
  db.query(
    "DELETE FROM staff WHERE id=?",
    [req.params.id],
    (err) => res.send(err || "Deleted")
  );
});
app.listen(3000, () => console.log("Server running on port 3000"));