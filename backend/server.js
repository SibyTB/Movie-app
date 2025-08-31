import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { connectDB } from "../backend/src/db.js";
import omdbRoutes from "../backend/src/routes/omdb.js";
import watchlistRoutes from "../backend/src/routes/watchlist.js";


dotenv.config();


const app = express();
// app.use(cors());
app.use(cors({
  origin: "http://localhost:5174"
}));
app.use(express.json());


app.use("/api/omdb", omdbRoutes);
app.use("/api/watchlist", watchlistRoutes);


const port = process.env.PORT || 5052;


connectDB(process.env.MONGO_URI)
.then(() => {
app.listen(port, () => console.log(`🚀 Server running on http://localhost:${port}`));
})
.catch((err) => {
console.error("Mongo connection error", err);
process.exit(1);
});