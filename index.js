import express from "express";
import artworkRoutes from "./routes/artworkRoutes.js";
import { renderError } from "./utils/errorUtils.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.use(express.static("public"));
app.use("/explore", artworkRoutes);

app.get("/", (req, res) => {
  res.render("index", {
    pageTitle: "Curio Cabinet",
  });
});

app.get("/favorites", (req, res) => {
  res.render("favorites", {
    pageTitle: "My Favorites | Curio Cabinet",
  });
});

app.use((req, res) => {
  return renderError(
    res,
    404,
    "Page not found",
    "The page you are looking for does not exist.",
  );
});

app.use((error, req, res, next) => {
  console.error(error);

  if (res.headersSent) {
    return next(error);
  }

  return renderError(
    res,
    500,
    "Something went wrong",
    "An unexpected error occurred. Please try again later.",
  );
});

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
