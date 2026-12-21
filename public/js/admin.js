const bookingTable = document.querySelector("#booking-table");
const bookingRows = document.querySelector("#bookings");
const bookingStatus = document.querySelector("#booking-status");
const classList = document.querySelector("#class-list");
const classStatus = document.querySelector("#class-status");
const classForm = document.querySelector("#class-form");
const addStatus = document.querySelector("#add-status");

//ERROR HANDLING
async function request(url, options) {
  let response;
  try {
    response = await fetch(url, options);
  } catch (error) {
    throw new Error("Could not reach the server. Please try again.");
  }
  if (response.status === 204) return;
  const result = await response.json();
  if (!response.ok) throw new Error(result.error);
  return result;
}

//MEMBERSHIP REQUESTS
async function loadBookings() {
  try {
    const bookings = await request("/api/bookings");
    bookingRows.replaceChildren();
    bookingTable.hidden = bookings.length === 0;
    bookingStatus.textContent = bookings.length ? "" : "No membership requests yet.";
    for (const booking of bookings) {
      const row = document.createElement("tr");
      for (const value of [booking.name, booking.email, booking.plan, booking.date]) {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      }
      bookingRows.append(row);
    }
  } catch (error) {
    bookingStatus.textContent = error.message;
  }
}

//DELETE CLASS
async function deleteClass(item, button) {
  button.disabled = true;
  try {
    await request("/api/classes/" + item.id, { method: "DELETE" });
    saveFavourites(getFavourites().filter((id) => id !== item.id));
    updateFavouritesCount();
    addStatus.textContent = "";
    await loadClasses();
  } catch (error) {
    classStatus.textContent = error.message;
    button.disabled = false;
  }
}

//CLASSES LIST
async function loadClasses() {
  try {
    const classes = await request("/api/classes");
    classList.replaceChildren();
    classStatus.textContent = classes.length ? "" : "No classes yet.";
    for (const item of classes) {
      const row = document.createElement("li");
      const title = document.createElement("span");
      title.textContent = item.name + " · " + item.price.toLocaleString("en-US") + " ₸";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "fav-button";
      button.textContent = "Delete";
      button.setAttribute("aria-label", "Delete " + item.name);
      button.addEventListener("click", () => deleteClass(item, button));
      row.append(title, button);
      classList.append(row);
    }
  } catch (error) {
    classStatus.textContent = error.message;
  }
}

//CLASS FORM
classForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  const button = classForm.querySelector("button");
  if (button.disabled) return;
  button.disabled = true;
  addStatus.textContent = "";

  const data = Object.fromEntries(new FormData(classForm));
  data.price = Number(data.price);
  data.duration = Number(data.duration);
  try {
    const item = await request("/api/classes", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    classForm.reset();
    addStatus.textContent = item.name + " added.";
    await loadClasses();
  } catch (error) {
    addStatus.textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

loadBookings();
loadClasses();
