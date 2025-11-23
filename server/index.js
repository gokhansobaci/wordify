import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import dotenv from "dotenv";
import Word from "./models/Word.js";



dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// ENV
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
    console.error("MONGO_URI .env içinde tanımlı değil!");
    process.exit(1);
}

// Mongo bağlantısı
mongoose
    .connect(MONGO_URI)
    .then(() => {
        console.log("✅ MongoDB bağlantısı başarılı");
    })
    .catch((err) => {
        console.error("❌ MongoDB bağlantı hatası:", err.message);
    });

// Basit test endpoint
app.get("/api/health", (req, res) => {
    res.json({ status: "ok", message: "Backend çalışıyor" });
});

// Örnek word oluşturma (test amaçlı)
app.post("/api/words", async (req, res) => {
    try {
        const { english, turkish, level, example } = req.body;

        const word = await Word.create({
            english,
            turkish,
            level,
            example,
        });

        res.status(201).json(word);
    } catch (err) {
        console.error(err);
        res.status(400).json({ error: err.message });
    }
});

app.get("/api/words", async (req, res) => {
    try {
        const words = await Word.find().sort({ createdAt: -1 });
        res.json(words);
    } catch (err) {
        res.status(500).json({ error: "Bir hata oluştu" });
    }
});

app.listen(PORT, () => {
    console.log(`🚀 Server ${PORT} portunda çalışıyor`);
});
