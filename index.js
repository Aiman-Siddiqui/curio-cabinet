import express from "express";
import artworkRoutes from "./routes/artworkRoutes.js";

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

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});
