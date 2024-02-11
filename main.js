let elementGalleryPaintings = document.getElementById("galleryPaintings");

window.onload = function () {
  startup();
};

async function startup() {
  displayGalleries();
}

function displayGalleries() {
  fetch(`./json/galleries.json`)
    .then((response) => response.text())
    .then((textString) => {
      let galleries = JSON.parse(textString);
      galleries.sort((a, b) => a.galleryOrder - b.galleryOrder);
      console.log(galleries);
      galleries.forEach((gallery) => {
        displayPaintingsByGallery(gallery.galleryName);
      });
    });
}
function displayPaintingsByGallery(galleryName) {
  console.log(galleryName);
  // var result = jsObjects.filter((obj) => {
  //   return obj.b === 6;
  // });
}

function displayPaintings() {
  fetch(`./json/paintings.json`)
    .then((response) => response.text())
    .then((textString) => {
      let paintings = JSON.parse(textString);
      insertPaintings(paintings);
      return textString;
    });
}

async function readJsonFile(filename) {
  fetch(`./json/${filename}`)
    .then((response) => response.text())
    .then((textString) => {
      console.log("reading...");
      let javascriptObject = JSON.parse(textString);
      return javascriptObject;
    });
}

function insertPaintings(paintings) {
  for (let index = 0; index < paintings.length; index = index + 1) {
    let painting = paintings[index];
    let div = document.createElement("div");
    div.classList.add("paintingImage");
    let paddedNumber = String(paintings[index].number).padStart(3, "0");
    let filename = "photo_" + paddedNumber;
    div.style.backgroundImage = `url(working_img/${filename}.jpg)`;
    elementGalleryPaintings.appendChild(div);
  }
}

function insertAllPaintings() {
  for (let index = 1; index < 36; index = index + 1) {
    let div = document.createElement("div");
    div.classList.add("paintingImage");
    let paddedNumber = String(index).padStart(3, "0");
    let filename = "photo_" + paddedNumber;
    div.style.backgroundImage = `url(working_img/${filename}.jpg)`;
    elementGalleryPaintings.appendChild(div);
  }
}
