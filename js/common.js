//BURGER
const burgerButton = document.querySelector("#burger");
const navMenu = document.querySelector("#nav");

burgerButton.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  burgerButton.setAttribute("aria-expanded", navMenu.classList.contains("open"));
});


navMenu.addEventListener("click", (event) => {
  if (event.target.closest(".nav-link")) {
    navMenu.classList.remove("open");
    burgerButton.setAttribute("aria-expanded", false);
  }
});

//THEME
const THEME_KEY = "ironfit-theme";
const themeButton = document.querySelector("#theme-button");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  if (isDark) {
    themeButton.textContent = "☀";
  } else {
    themeButton.textContent = "☾";
  }
  themeButton.setAttribute("aria-pressed", isDark);
}

themeButton.addEventListener("click", () => {
  let newTheme;
  if (document.body.classList.contains("dark")) {
    newTheme = "light";
  } else {
    newTheme = "dark";
  }
  applyTheme(newTheme);
  localStorage.setItem(THEME_KEY, newTheme);
});


applyTheme(localStorage.getItem(THEME_KEY) ?? "light");

//FAVOURITES
const FAVOURITES_KEY = "ironfit-favourites";
const favCountElement = document.querySelector("#fav-count");

function getFavourites() {
  return JSON.parse(localStorage.getItem(FAVOURITES_KEY)) ?? [];
}

function saveFavourites(ids) {
  localStorage.setItem(FAVOURITES_KEY, JSON.stringify(ids));
}

function updateFavouritesCount() {
  favCountElement.textContent = getFavourites().length;
}

updateFavouritesCount();
