import { getArtworks } from "../services/artworkService.js";
import express from "express";
import { MAX_PAGE } from "../config/pagination.js";
import { getPageNumbers } from "../utils/paginationUtils.js";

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

    // console.log(pageNumbers);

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
    res.status(500).json({ message: "Unable to retrieve artworks" });
  }
});

export default router;
