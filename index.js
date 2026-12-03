import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index", {
    pageTitle: "Curio Cabinet",
  });
});

app.get("/explore", async (req, res) => {
  try {
    const response = await fetch(
      "https://api.artic.edu/api/v1/artworks?limit=20",
    );
    if (!response.ok) {
      throw new Error(`Art Institute API failed: ${response.status}`);
    }
    const result = await response.json();

    const artworks = result.data;
    const filteredArtworks = artworks.filter(
      (artwork) => artwork.image_id !== null,
    );

    const iiifUrl = result.config.iiif_url;

    const mappedArtworks = filteredArtworks.map((artwork) => {
      return {
        id: artwork.id,
        title: artwork.title,
        artist: artwork.artist_title,
        date: artwork.date_display,
        origin: artwork.place_of_origin,
        imageUrl: `${iiifUrl}/${artwork.image_id}/full/843,/0/default.jpg`,
      };
    });
    res.json(mappedArtworks);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Unable to retrieve artworks" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
