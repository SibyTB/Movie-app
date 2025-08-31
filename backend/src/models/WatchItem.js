import mongoose from "mongoose";


const WatchItemSchema = new mongoose.Schema(
{
imdbID: { type: String, required: true, unique: true },
Title: String,
Year: String,
Poster: String,
Type: String
},
{ timestamps: true }
);


export default mongoose.model("WatchItem", WatchItemSchema);