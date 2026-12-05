import { getArtworks } from "../services/artworkService.js";
import express from "express";

const router = express.Router();

router.get("/", async (req, res) => {
  const searchTerm = req.query.q;
  try {
    const artworks = await getArtworks(searchTerm);
    res.render("explore", {
      pageTitle: "Explore | Curio Cabinet",
      artworks: artworks,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to retrieve artworks" });
  }
});

export default router;
