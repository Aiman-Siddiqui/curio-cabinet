import { buildImageUrl } from "../utils/imageUtils.js";

export async function getArtworks(searchTerm = "") {
  const baseUrl = "https://api.artic.edu/api/v1/artworks/search";
  const query = {
    bool: {
      filter: [
        {
          exists: {
            field: "image_id",
          },
        },
        {
          term: {
            is_public_domain: true,
          },
        },
      ],
      must_not: [
        {
          term: {
            "artwork_type_title.keyword": "Archives (groupings)",
          },
        },
      ],
    },
  };

  const requestParams = {
    limit: 20,
    fields:
      "id,title,image_id,artist_title,date_display,place_of_origin,thumbnail,artwork_type_title,is_public_domain",
    query: query,
  };

  if (searchTerm.trim()) {
    requestParams.q = searchTerm.trim();
  }

  const params = new URLSearchParams({
    params: JSON.stringify(requestParams),
  });

  const url = `${baseUrl}?${params.toString()}`;

  const response = await fetch(url);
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
      title: artwork.title ?? "No Title",
      artist: artwork.artist_title ?? "Unknown artist",
      date: artwork.date_display ?? "Unknown date",
      origin: artwork.place_of_origin ?? "Unknown origin",
      altText: artwork.thumbnail?.alt_text ?? artwork.title ?? "Artwork",
      imageUrl: buildImageUrl(iiifUrl, imageId),
    };
  });
  return mappedArtworks;
}
