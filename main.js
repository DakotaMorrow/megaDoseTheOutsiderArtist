let elementGalleryPaintings = document.getElementById("galleryPaintings");

window.onload = function () {
  // displayPaintings();
  insertAllPaintings();
};

function displayPaintings() {
  fetch(`./json/paintings.json`)
    .then((response) => response.text())
    .then((textString) => {
      let paintings = JSON.parse(textString);
      insertPaintings(paintings);
      return textString;
    });
}

function insertPaintings(paintings) {
  for (let index = 0; index < paintings.length; index = index + 1) {
    let painting = paintings[index];
    let div = document.createElement("div");
    div.classList.add("paintingImage");
    let filename = "photo_" + (index + 1);
    div.style.backgroundImage = `url(working_img/${filename}.jpg)`;
    elementGalleryPaintings.appendChild(div);
  }
}

function insertAllPaintings() {
  for (let index = 1; index < 36; index = index + 1) {
    let div = document.createElement("div");
    div.classList.add("paintingImage");
    let filename = "photo_" + index;
    div.style.backgroundImage = `url(working_img/${filename}.jpg)`;
    elementGalleryPaintings.appendChild(div);
  }
}
