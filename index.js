const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const crypto = require("crypto");
const app = express();
const PORT = 3000; // ✅ ini port untuk server Express, bukan 3306

app.use(bodyParser.json());

// 🔗 Koneksi ke database MySQL
const db = mysql.createConnection({
  host: "localhost",
  user: "ramaa",
  password: "tegar0811", // isi password MySQL kamu kalau ada
  database: "praktikum7db",
  port: 3306 // ✅ ini port database MySQL
});

db.connect((err) => {
  if (err) {
    console.error("❌ Koneksi database gagal:", err);
  } else {
    console.log("✅ Terhubung ke MySQL");
  }
});

// 🧩 Endpoint generate API key
app.post("/generate-key", (req, res) => {
  const { name } = req.body;
  const apiKey = crypto.randomBytes(16).toString("hex");

  db.query(
    "INSERT INTO api_keys (name, api_key) VALUES (?, ?)",
    [name, apiKey],
    (err, result) => {
      if (err) {
        console.error("Gagal menyimpan API key:", err);
        return res.status(500).json({ message: "Error menyimpan data" });
      }
      res.json({ message: "API Key berhasil dibuat!", apiKey });
    }
  );
});

// 🚀 Jalankan server
app.listen(PORT, () => {
  console.log(`🌐 Server berjalan di http://localhost:${PORT}`);
});
