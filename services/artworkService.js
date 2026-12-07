import { buildImageUrl } from "../utils/imageUtils.js";
import { PAGE_SIZE } from "../config/pagination.js";

export async function getArtworks(searchTerm = "", category = "all", page = 1) {
  const baseUrl = "https://api.artic.edu/api/v1/artworks/search";

  const categorySubjects = {
    landscape: ["landscape", "landscapes"],
    portrait: ["portrait", "portraits"],
    "still-life": ["still life", "still lifes"],
  };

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

  if (categorySubjects[category]) {
    query.bool.filter.push({
      bool: {
        should: categorySubjects[category].map((subject) => ({
          match_phrase: {
            subject_titles: subject,
          },
        })),
        minimum_should_match: 1,
      },
    });
  }

  const requestParams = {
    limit: PAGE_SIZE,
    page: page,
    fields:
      "id,title,image_id,artist_title,date_display,place_of_origin,thumbnail,artwork_type_title,is_public_domain,category_titles,classification_titles,subject_titles",
    query: query,
  };

  if (searchTerm.trim()) {
    query.bool.must = [
      {
        multi_match: {
          query: searchTerm.trim(),
          fields: [
            "title",
            "artist_title",
            "subject_titles",
            "classification_titles",
          ],
          operator: "and",
        },
      },
    ];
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
  return {
    artworks: mappedArtworks,
    pagination: result.pagination,
  };
}

export async function getArtworkById(id) {
  const baseUrl = `https://api.artic.edu/api/v1/artworks/${id}`;

  const params = new URLSearchParams({
    fields:
      "id,title,artist_display,date_display,place_of_origin,short_description,medium_display,dimensions,credit_line,artwork_type_title,style_title,thumbnail,is_public_domain,image_id",
  });

  const url = `${baseUrl}?${params.toString()}`;

  const response = await fetch(url);

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error(`Art Institute API failed: ${response.status}`);
  }

  const result = await response.json();
  const artwork = result.data;
  const iiifUrl = result.config.iiif_url;

  return {
    id: artwork.id,
    title: artwork.title ?? "Untitled",
    artist: artwork.artist_display ?? "Unknown artist",
    date: artwork.date_display ?? "Unknown date",
    origin: artwork.place_of_origin ?? "Unknown origin",
    description: artwork.short_description ?? "No description available.",
    medium: artwork.medium_display ?? "Unknown medium",
    dimensions: artwork.dimensions ?? "Not available",
    creditLine: artwork.credit_line ?? "Not available",
    type: artwork.artwork_type_title ?? "Unknown type",
    style: artwork.style_title ?? "Unknown style",
    altText: artwork.thumbnail?.alt_text ?? artwork.title ?? "Artwork",
    isPublicDomain: artwork.is_public_domain === true,
    imageUrl:
      artwork.image_id && artwork.is_public_domain === true
        ? buildImageUrl(iiifUrl, artwork.image_id)
        : null,
  };
}
