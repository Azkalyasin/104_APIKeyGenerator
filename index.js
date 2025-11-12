import express from "express";
import bodyParser from "body-parser";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";
import mysql from "mysql2";
import dotenv from "dotenv";
import crypto from "crypto";

dotenv.config(); // Load file .env

const app = express();
const PORT = 3000;


const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
});

// 🔹 Cek koneksi
db.connect((err) => {
  if (err) {
    console.error("❌ Gagal konek ke database:", err);
  } else {
    console.log("✅ Berhasil terhubung ke MySQL!");
  }
});

// 🔹 Setup path
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 🔹 Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, "public"))); // folder untuk index.html

app.get("/generate", (req, res) => {
  const token = crypto.randomBytes(16).toString("hex"); // 32 karakter
  const query = "INSERT INTO tokens (token) VALUES (?)";

  db.query(query, [token], (err) => {
    if (err) {
      console.error("Error saat menyimpan token:", err);
      return res.status(500).json({ message: "❌ Gagal menyimpan token ke database" });
    }
    res.json({ message: "✅ Token berhasil dibuat dan disimpan", token });
  });
});





// 🔹 Jalankan server
app.listen(PORT, () => {
  console.log(`🚀 Server berjalan di http://localhost:${PORT}`);
});
