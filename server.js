const express = require("express");
const fs = require("fs");
const path = require("path");
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

const DATA_FILE = path.join(__dirname, "data.json");

function loadData() {
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ moods: [], journals: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DATA_FILE));
}

function saveData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2));
}

app.get("/api/moods", (req, res) => {
  const data = loadData();
  res.json(data.moods);
});

app.post("/api/moods", (req, res) => {
  const data = loadData();
  data.moods.push(req.body);
  saveData(data);
  res.json({ success: true });
});

app.get("/api/journals", (req, res) => {
  const data = loadData();
  res.json(data.journals);
});

app.post("/api/journals", (req, res) => {
  const data = loadData();
  data.journals.push(req.body);
  saveData(data);
  res.json({ success: true });
});

app.listen(PORT, () => console.log(`✅ Server running at http://localhost:${PORT}`));
