const STORAGE_KEY = "curioCabinetFavorites";

function getFavorites() {
  try {
    const storedFavorites = localStorage.getItem(STORAGE_KEY);

    const favorites = storedFavorites ? JSON.parse(storedFavorites) : [];

    return Array.isArray(favorites) ? favorites : [];
  } catch (error) {
    console.error("Unable to retrieve favorites:", error);
    return [];
  }
}

function saveFavorites(favorites) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  } catch (error) {
    console.error("Unable to save favorites:", error);
    alert("Unable to update your favorites. Please try again.");
  }
}

function isFavorite(id) {
  return getFavorites().some((artwork) => artwork.id === id);
}

function addFavorite(artwork) {
  const favorites = getFavorites();

  if (!isFavorite(artwork.id)) {
    favorites.push(artwork);
    saveFavorites(favorites);
  }
}

function removeFavorite(id) {
  const favorites = getFavorites();

  const updatedFavorites = favorites.filter((artwork) => artwork.id !== id);

  saveFavorites(updatedFavorites);
}

const favoriteButton = document.querySelector("#favorite-btn");

if (favoriteButton) {
  const artwork = JSON.parse(favoriteButton.dataset.artwork);
  const buttonText = favoriteButton.querySelector("span");

  function updateFavoriteButton() {
    const saved = isFavorite(artwork.id);

    favoriteButton.classList.toggle("saved", saved);
    favoriteButton.setAttribute("aria-pressed", String(saved));

    buttonText.textContent = saved ? "Saved to Favorites" : "Save to Favorites";
  }

  favoriteButton.addEventListener("click", () => {
    if (isFavorite(artwork.id)) {
      removeFavorite(artwork.id);
    } else {
      addFavorite(artwork);
    }

    updateFavoriteButton();
  });

  updateFavoriteButton();
}

function createFavoriteCard(artwork) {
  const card = document.createElement("article");
  card.className = "artwork-card";

  const link = document.createElement("a");
  link.className = "artwork-card-link";
  link.href = `/explore/${encodeURIComponent(artwork.id)}?from=favorites`;

  const imageWrapper = document.createElement("div");
  imageWrapper.className = "artwork-image";

  if (artwork.imageUrl) {
    const image = document.createElement("img");
    image.src = artwork.imageUrl;
    image.alt = artwork.altText;
    image.loading = "lazy";
    image.referrerPolicy = "no-referrer";

    imageWrapper.appendChild(image);
  } else {
    imageWrapper.textContent = "Image unavailable";
  }

  const info = document.createElement("div");
  info.className = "artwork-info";

  const title = document.createElement("h2");
  title.textContent = artwork.title;

  const artist = document.createElement("p");
  artist.textContent = artwork.artist;

  const date = document.createElement("p");
  date.textContent = artwork.date;

  info.append(title, artist, date);
  link.append(imageWrapper, info);

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-favorite-btn";
  removeButton.textContent = "Remove from Favorites";

  removeButton.addEventListener("click", () => {
    removeFavorite(artwork.id);
    renderFavorites();
  });

  card.append(link, removeButton);

  return card;
}

function renderFavorites() {
  const grid = document.querySelector("#favorites-grid");
  const emptyState = document.querySelector("#favorites-empty");
  const count = document.querySelector("#favorites-count");

  if (!grid || !emptyState || !count) return;

  const favorites = getFavorites();

  grid.replaceChildren();

  emptyState.hidden = favorites.length !== 0;
  grid.hidden = favorites.length === 0;
  count.hidden = favorites.length === 0;

  count.textContent = `${favorites.length} saved ${
    favorites.length === 1 ? "artwork" : "artworks"
  }`;

  favorites.forEach((artwork) => {
    grid.appendChild(createFavoriteCard(artwork));
  });
}

renderFavorites();
