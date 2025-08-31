import express from "express";
import axios from "axios";


const router = express.Router();


router.get("/search", async (req, res) => {
try {
const { q = "", page = 1 } = req.query;
if (!q) return res.json({ Search: [], totalResults: 0, Response: "False", Error: "Empty search" });


const url = `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&s=${encodeURIComponent(q)}&page=${page}`;
const { data } = await axios.get(url);
// Normalize for frontend
const total = Number(data.totalResults || 0);
res.json({ ...data, totalResults: total });
} catch (e) {
res.status(500).json({ Response: "False", Error: "Server error" });
}
});


router.get("/movie/:imdbID", async (req, res) => {
try {
const { imdbID } = req.params;
const url = `https://www.omdbapi.com/?apikey=${process.env.OMDB_API_KEY}&i=${encodeURIComponent(imdbID)}&plot=full`;
const { data } = await axios.get(url);
res.json(data);
} catch (e) {
res.status(500).json({ Response: "False", Error: "Server error" });
}
});


export default router;