const filter = document.querySelector(".filter");
filter.innerHTML = "";

photosArray.forEach((photo) => {
  filter.innerHTML += `
    <div class="card" tabindex="0" aria-label="View ${photo.title}">
      <img class="post_img" src="${photo.imageUrl}" alt="${photo.title}">
      <img class="fullscreen" src="./assets/eye.svg" alt="">
      <span class="title">${photo.title}</span>
      <span class="categorie">${photo.category}</span>
    </div>
  `;
});