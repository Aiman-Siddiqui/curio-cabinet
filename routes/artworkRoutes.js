import { getArtworks, getArtworkById } from "../services/artworkService.js";
import express from "express";
import { MAX_PAGE } from "../config/pagination.js";
import { getPageNumbers } from "../utils/paginationUtils.js";
import { renderError } from "../utils/errorUtils.js";

const router = express.Router();

router.get("/", async (req, res) => {
  const searchTerm = typeof req.query.q === "string" ? req.query.q.trim() : "";
  const allowedCategories = ["all", "landscape", "portrait", "still-life"];
  const category = allowedCategories.includes(req.query.category)
    ? req.query.category
    : "all";
  const requestedPage =
    typeof req.query.page === "string" ? Number(req.query.page) : NaN;

  const page =
    Number.isSafeInteger(requestedPage) &&
    requestedPage > 0 &&
    requestedPage <= MAX_PAGE
      ? requestedPage
      : 1;

  try {
    const { artworks, pagination } = await getArtworks(
      searchTerm,
      category,
      page,
    );

    const accessibleTotalPages = Math.min(pagination.total_pages, MAX_PAGE);

    if (accessibleTotalPages > 0 && page > accessibleTotalPages) {
      const params = new URLSearchParams({
        q: searchTerm,
        category,
        page: String(accessibleTotalPages),
      });

      return res.redirect(`/explore?${params.toString()}`);
    }

    const pageNumbers = getPageNumbers(
      pagination.current_page,
      accessibleTotalPages,
    );

    res.render("explore", {
      pageTitle: "Explore | Curio Cabinet",
      artworks,
      searchTerm,
      category,
      pagination,
      accessibleTotalPages,
      pageNumbers,
    });
  } catch (error) {
    console.error(error);

    return renderError(
      res,
      500,
      "Something went wrong",
      "We couldn't retrieve the collection. Please try again later.",
    );
  }
});

router.get("/:id", async (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isSafeInteger(id) || id <= 0) {
    return renderError(
      res,
      400,
      "Invalid artwork ID",
      "The artwork ID provided is not valid.",
    );
  }

  try {
    const artwork = await getArtworkById(id);

    if (!artwork) {
      return renderError(
        res,
        404,
        "Artwork not found",
        "The requested artwork could not be found in our collection.",
      );
    }

    const searchTerm = typeof req.query.q === "string" ? req.query.q : "";

    const category =
      typeof req.query.category === "string" ? req.query.category : "all";

    const page = typeof req.query.page === "string" ? req.query.page : "1";

    const params = new URLSearchParams({
      q: searchTerm,
      category,
      page,
    });

    const fromFavorites = req.query.from === "favorites";

    const backUrl = fromFavorites
      ? "/favorites"
      : `/explore?${params.toString()}`;

    const backLabel = fromFavorites
      ? "Back to Favorites"
      : "Back to Collection";

    res.render("artworkDetails", {
      pageTitle: `${artwork.title} | Curio Cabinet`,
      artwork,
      backUrl,
      backLabel,
    });
  } catch (error) {
    console.error(error);

    return renderError(
      res,
      500,
      "Something went wrong",
      "We couldn't retrieve this artwork. Please try again later.",
    );
  }
});

export default router;
