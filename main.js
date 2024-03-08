let elementGalleryPaintings = document.getElementById("galleryPaintings");
let elementGalleries = document.getElementById("galleries");
let elementHamburger = document.getElementById("hamburger");
let hambugerClickCount = 0;

window.onload = function () {
  startup();
};

async function startup() {
  displayGalleries();
  elementHamburger.addEventListener("click", () => {
    hambugerClickCount += 1;
    hamburger.classList.toggle("is-active");
    console.log("hamburger clicked");
  });
}

function displayGalleries() {
  fetch(`./json/galleries.json`)
    .then((response) => response.text())
    .then((textString) => {
      let galleries = JSON.parse(textString);
      galleries.sort((a, b) => a.galleryOrder - b.galleryOrder);
      galleries.forEach((gallery) => {
        let elementGallery = document.createElement("div");
        elementGallery.classList.add("gallery");

        let elementGalleryTitle = document.createElement("div");
        elementGalleryTitle.classList.add("galleryTitle");
        elementGalleryTitle.innerHTML = gallery.galleryName;

        let elementGalleryPaintings = document.createElement("div");
        elementGalleryPaintings.classList.add("galleryPaintings");
        elementGalleryPaintings.id = gallery.galleryName;

        elementGallery.appendChild(elementGalleryTitle);
        elementGallery.appendChild(elementGalleryPaintings);
        elementGalleries.appendChild(elementGallery);

        displayPaintingsByGallery(gallery.galleryName);
      });
    });
}
function displayPaintingsByGallery(galleryName) {
  fetch(`./json/paintings.json`)
    .then((response) => response.text())
    .then((textString) => {
      let paintings = JSON.parse(textString);
      let filteredGalleryPaintings = [];
      paintings.forEach((painting) => {
        // console.log("Large " + painting.paintingName);
        if (painting.galleryName == galleryName)
          filteredGalleryPaintings.push(painting);
      });

      let elementGallery = document.getElementById(galleryName);

      filteredGalleryPaintings.forEach((painting) => {
        let elementPainting = document.createElement("div");
        let elementPaintingImage = document.createElement("div");
        let elementPaintingInfo = document.createElement("div");
        elementPaintingInfo.classList.add("paintingInfo");
        let elementPaintingInfoName = document.createElement("div");
        elementPaintingInfoName.classList.add("paintingInfoName");
        let elementPaintingInfoPrice = document.createElement("div");
        elementPaintingInfoPrice.classList.add("paintingInfoPrice");
        elementPaintingImage.classList.add("paintingImage");
        let filename = painting.filename;
        elementPaintingImage.style.backgroundImage = `url(working_img/${filename})`;
        elementPaintingInfoName.innerHTML = painting.paintingName;
        elementPaintingInfoPrice.innerHTML = `$ ${painting.price}`;
        elementPaintingInfo.appendChild(elementPaintingInfoName);
        elementPaintingInfo.appendChild(elementPaintingInfoPrice);

        elementPainting.appendChild(elementPaintingImage);
        elementPainting.appendChild(elementPaintingInfo);
        elementGallery.appendChild(elementPainting);
      });
    });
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
