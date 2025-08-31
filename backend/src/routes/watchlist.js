import express from "express";
import WatchItem from "../models/WatchItem.js";


const router = express.Router();


// List with pagination
router.get("/", async (req, res) => {
try {
const page = Math.max(parseInt(req.query.page || 1), 1);
const limit = Math.min(Math.max(parseInt(req.query.limit || 8), 1), 50);
const skip = (page - 1) * limit;


const [items, total] = await Promise.all([
WatchItem.find({}).sort({ createdAt: -1 }).skip(skip).limit(limit),
WatchItem.countDocuments({})
]);


res.json({ items, total, page, pages: Math.ceil(total / limit) });
} catch (e) {
res.status(500).json({ message: "Server error" });
}
});


// Add (idempotent)
router.post("/", async (req, res) => {
try {
const { imdbID, Title, Year, Poster, Type } = req.body;
if (!imdbID) return res.status(400).json({ message: "imdbID required" });


const upserted = await WatchItem.findOneAndUpdate(
{ imdbID },
{ imdbID, Title, Year, Poster, Type },
{ upsert: true, new: true, setDefaultsOnInsert: true }
);


res.status(201).json(upserted);
} catch (e) {
res.status(500).json({ message: "Server error" });
}
});


// Remove
router.delete("/:imdbID", async (req, res) => {
try {
const { imdbID } = req.params;
await WatchItem.deleteOne({ imdbID });
res.json({ ok: true });
} catch (e) {
res.status(500).json({ message: "Server error" });
}
});


export default router;