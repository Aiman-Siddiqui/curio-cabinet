import { getArtworks } from "../services/artworkService.js";
import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const artworks = await getArtworks();
    res.json(artworks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to retrieve artworks" });
  }
});

export default router;
