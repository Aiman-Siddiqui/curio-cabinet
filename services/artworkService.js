import { buildImageUrl } from "../utils/imageUtils.js";

export async function getArtworks() {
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
    const imageId = artwork.image_id;
    return {
      id: artwork.id,
      title: artwork.title,
      artist: artwork.artist_title,
      date: artwork.date_display,
      origin: artwork.place_of_origin,
      imageUrl: buildImageUrl(iiifUrl, imageId),
    };
  });
  return mappedArtworks;
}
