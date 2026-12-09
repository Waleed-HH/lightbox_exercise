const fullscreen_array = document.querySelectorAll(".fullscreen");
const lightbox = document.querySelector(".lightbox");
const lightboxBlackBg = document.querySelector(".lightbox__box");
const lightboxClose = document.querySelector(".lightbox__close");
const imgThumbnail = document.getElementById("imgThumbnail");
const lightboxNext = document.querySelector(".lightbox__next");
const lightboxPrev = document.querySelector(".lightbox__prev");
const lightboxRef = document.querySelector(".lightbox__ref");
const lightboxCat = document.querySelector(".lightbox__cat");

let showLightBox = false;
let arrayIndex = null;

function checkLighBox() {
  showLightBox = !showLightBox;
  lightbox.style.display = showLightBox ? "flex" : "none";
}

function updateDom(passedIndex) {
  const photo = photosArray[passedIndex];
  imgThumbnail.src = photo.imageUrl;
  lightboxRef.textContent = photo.reference;
  lightboxCat.textContent = photo.category;
}

function openLightbox(i) {
  arrayIndex = i;
  updateDom(arrayIndex);
  checkLighBox();
}

fullscreen_array.forEach((icon, i) => {
  icon.addEventListener("click", () => openLightbox(i));
});

lightboxClose.addEventListener("click", checkLighBox);

window.addEventListener("click", (e) => {
  if (
    e.target == lightboxBlackBg ||
    e.target.className === "lightbox__container" ||
    e.target.className === "lightbox"
  ) {
    lightbox.style.display = "none";
    showLightBox = false;
  }
});

function addImageIndex() {
  arrayIndex = arrayIndex === photosArray.length - 1 ? 0 : arrayIndex + 1;
  updateDom(arrayIndex);
}

function removeImageIndex() {
  arrayIndex = arrayIndex === 0 ? photosArray.length - 1 : arrayIndex - 1;
  updateDom(arrayIndex);
}

lightboxNext.addEventListener("click", () => {
  addImageIndex();
});

lightboxPrev.addEventListener("click", () => {
  removeImageIndex();
});

window.addEventListener("keydown", (e) => {
  if (showLightBox && e.code === "Escape") {
    lightbox.style.display = "none";
    showLightBox = false;
    return;
  }
  if (showLightBox && e.code === "ArrowRight") {
    return addImageIndex();
  }
  if (showLightBox && e.code === "ArrowLeft") {
    return removeImageIndex();
  }
});