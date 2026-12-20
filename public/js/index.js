const classGrid = document.querySelector("#class-grid");
const classEmpty = document.querySelector("#class-empty");
const classLoading = document.querySelector("#class-loading");
const classError = document.querySelector("#class-error");
const classSearch = document.querySelector("#class-search");
const classSort = document.querySelector("#class-sort");
const classFilters = document.querySelector("#class-filters");

let classes = null;
let activeCategory = "all";

function formatPrice(amount) {
  return `${amount.toLocaleString("en-US")} ₸`;
}

//CARD
function createClassCard(item) {
  const card = document.createElement("article");
  card.className = "class-card";

  const image = document.createElement("img");
  image.className = "class-card-img";
  image.src = item.image;
  image.alt = item.name;

  const body = document.createElement("div");
  body.className = "class-card-body";

  const tag = document.createElement("span");
  tag.className = "class-tag";
  tag.textContent = item.category;

  const title = document.createElement("h3");
  title.className = "class-card-title";
  title.textContent = item.name;

  const meta = document.createElement("p");
  meta.className = "class-card-meta";
  meta.textContent = `${item.level} · ${item.duration} min`;

  const text = document.createElement("p");
  text.className = "class-card-text";
  text.textContent = item.description;

  const footer = document.createElement("div");
  footer.className = "class-card-footer";

  const price = document.createElement("p");
  price.className = "class-card-price";
  price.textContent = formatPrice(item.price);

  const favButton = document.createElement("button");
  favButton.type = "button";
  favButton.className = "fav-button";
  favButton.dataset.id = item.id;
  setFavouriteButtonState(favButton, getFavourites().includes(item.id));

  body.append(tag, title, meta, text, footer);
  footer.append(price, favButton);
  card.append(image, body);
  return card;
}

//RENDER LIST
function renderCards(list) {
  classGrid.textContent = ""; // remove old cards
  classEmpty.hidden = list.length > 0;

  for (const item of list) {
    classGrid.append(createClassCard(item));
  }
}

//SORT
function getVisibleClasses() {
  const searchText = classSearch.value.trim().toLowerCase();

  const result = classes.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.category === activeCategory;
    const matchesSearch = item.name.toLowerCase().includes(searchText);
    return matchesCategory && matchesSearch;
  });

  const sortMode = classSort.value;
  if (sortMode === "price-asc") {
    result.sort((a, b) => a.price - b.price);
  } else if (sortMode === "price-desc") {
    result.sort((a, b) => b.price - a.price);
  } else if (sortMode === "name-asc") {
    result.sort((a, b) => a.name.localeCompare(b.name));
  } else if (sortMode === "name-desc") {
    result.sort((a, b) => b.name.localeCompare(a.name));
  }

  return result;
}

function updateClasses() {
  if (classes === null) {
    return;
  }
  renderCards(getVisibleClasses());
}

//LOAD CLASSES
async function loadClasses() {
  classLoading.hidden = false;
  classError.hidden = true;

  try {
    const response = await fetch("/api/classes");
    if (!response.ok) {
      throw new Error(`HTTP error ${response.status}`);
    }
    classes = await response.json();
    // A deleted class must no longer count as a favourite.
    const ids = new Set(classes.map((item) => item.id));
    saveFavourites(getFavourites().filter((id) => ids.has(id)));
    updateFavouritesCount();
    updateClasses();
  } catch (error) {
    classError.hidden = false;
  } finally {
    classLoading.hidden = true;
  }
}

//CATEGORY
classFilters.addEventListener("click", (event) => {
  const button = event.target.closest(".filter-button");
  if (!button) {
    return;
  }

  activeCategory = button.dataset.category;
  classFilters.querySelectorAll(".filter-button").forEach((filterButton) => {
    filterButton.classList.toggle("active", filterButton === button);
  });
  updateClasses();
});


classSearch.addEventListener("input", updateClasses);

classSort.addEventListener("change", updateClasses);

//FAVOURITES
function setFavouriteButtonState(button, isFavourite) {
  button.classList.toggle("active", isFavourite);
  button.textContent = isFavourite ? "♥ Saved" : "♡ Save";
  button.setAttribute("aria-pressed", isFavourite);
}


classGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".fav-button");
  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);
  const favourites = getFavourites();
  const isSaved = favourites.includes(id);
  const updated = isSaved ? favourites.filter((savedId) => savedId !== id) : [...favourites, id];

  saveFavourites(updated);
  updateFavouritesCount();
  setFavouriteButtonState(button, !isSaved);
});


loadClasses();
