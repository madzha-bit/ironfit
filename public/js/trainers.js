//TRAINER PROFILE
const trainerDialog = document.querySelector("#trainer-dialog");
const dialogImage = document.querySelector("#dialog-img");
const dialogBody = document.querySelector("#dialog-body");

// Click on a photo: copy this trainer's photo and text into the window.
document.querySelectorAll(".trainer-photo").forEach((button) => {
  button.addEventListener("click", () => {
    const card = button.closest(".trainer");
    const image = card.querySelector(".trainer-img");

    dialogImage.src = image.dataset.wide; // the 16:9 version of the photo
    dialogImage.alt = card.querySelector(".trainer-title").textContent;
    const info = card.querySelector(".trainer-info").cloneNode(true); // copy the block
    dialogBody.replaceChildren(...info.childNodes); // put its elements into the window
    trainerDialog.showModal();
  });
});

// Close with the button or a click outside the window (Esc works by itself).
document.querySelector("#dialog-close").addEventListener("click", () => trainerDialog.close());

trainerDialog.addEventListener("click", (event) => {
  if (event.target === trainerDialog) {
    trainerDialog.close();
  }
});
