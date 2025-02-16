import { gsap } from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";

gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

let elementGalleryPaintings = document.getElementById("galleryPaintings");
let elementGalleries = document.getElementById("galleries");
let elementGallery = document.getElementById("Gallery");
let elementHamburger = document.getElementById("hamburger");
let elementHamburgerPanel = document.getElementById("hamburgerPanel");
let hambugerClickCount = 0;
let elementModal = document.getElementById("modal");
let elementModalContent = document.getElementById("modal-content");
let elementModalClose = document.getElementById("modal-close");
let elementDakota = document.getElementById("dakota");
let elementContactDesktopPanelBioText = document.getElementById(
  "contactDesktopPanelBioText"
);
let elementContactDesktopPanel = document.getElementById("contactDesktopPanel");
let elementContactDesktopPanelInfo = document.getElementById(
  "contactDesktopPanelInfo"
);

window.onload = async function () {
  startup();
};

async function startup() {
  addYoutubeLinks();
  addHamburgerMenuItemsEventHandlerss();
  let useGalleries = true;
  if (useGalleries) displayPaintingsWithGalleries();
  if (!useGalleries) displayPaintingsSingleGallery();

  elementHamburger.addEventListener("click", () => {
    hamburger.classList.toggle("is-active");
    let hamburger_displayed = hamburger.classList.contains("is-active");
    let panelBox = elementHamburgerPanel.getBoundingClientRect();
    let width = panelBox.width;
    let durationSeconds = 0.25;

    console.log(hamburger_displayed);

    if (!hamburger_displayed) {
      closeHamburgerPanel();
    }

    if (hamburger_displayed) {
      openHamburgerPanel();
    }
  });
  elementModalClose.addEventListener("click", () => {
    hideModal();
  });
  gsap.to(".downArrow", { y: 20, duration: 1, repeat: -1, yoyo: true });
  window.setTimeout(scrollBottomTrigger, 2000);
}

function addHamburgerMenuItemsEventHandlerss() {
  let menuItems = document.getElementsByClassName("hamburgerPanelInfoItem");
  let menuItemsArray = [...menuItems];
  menuItemsArray.forEach((menuItem) => {
    menuItem.addEventListener("click", (event) => {
      let value = event.target.innerHTML;
      value = value.toLowerCase();
      window.location.href = `#${value}`;
      if (value == "home") {
        window.location.href = `#home`;
      }
      if (value == "gallery") {
        window.location.href = `#galleries`;
        window.scrollBy(0, -40);
      }
      if (value == "contact") {
        window.location.href = `#contact`;
      }
      closeHamburgerPanel();
    });
  });
}

export function closeHamburgerPanel() {
  console.log("In Close");
  // hamburger.classList.toggle("is-active");
  let box = elementHamburgerPanel.getBoundingClientRect();
  let width = box.width;
  let durationSeconds = 0.25;
  gsap.to(elementHamburgerPanel, {
    right: -width,
    duration: durationSeconds,
  });
}

function openHamburgerPanel() {
  let durationSeconds = 0.25;
  gsap.to(elementHamburgerPanel, { right: 0, duration: durationSeconds });
}

function addYoutubeLinks() {
  let elementYouTube = document.getElementById("youtube");
  let elementYouTubeMega = document.getElementById("youtubeMega");
  let link = `https://www.youtube.com/@MegadoseTheOutsiderArtist`;

  elementYouTube.addEventListener("click", () => {
    window.open(link, "_blank");
  });
  elementYouTubeMega.addEventListener("click", () => {
    window.open(link, "_blank");
  });
}

function scrollBottomTrigger() {
  if (getWidth() > 500) {
    let timeline = gsap.timeline({
      scrollTrigger: {
        trigger: elementContactDesktopPanelBioText,
        start: "top bottom",
        // markers: {
        //   startColor: "blue",
        //   endColor: "blue",
        //   fontSize: "18px",
        //   fontWeight: "bold",
        //   indent: 20,
        // },
      },
      onEnter: message,
    });
    timeline.to(window, {
      duration: 1,
      scrollTo: { y: "#dakota", offsetY: 70 },
    });
  }
}

function message() {
  console.log("In callback");
}

function hideModal() {
  elementModal.style.display = "none";
}

function displayModal(backgroundImage) {
  let backgroundImageUrl = `url(/working_img/${backgroundImage})`;
  elementModalContent.style.backgroundImage = backgroundImageUrl;
  elementModal.style.display = "block";
}

function displayPaintingsSingleGallery() {
  createGallery("Gallery");
  displayPaintingsByGallery("Gallery", false);
}

function displayPaintingsWithGalleries() {
  fetch(`./json/galleries.json`)
    .then((response) => response.text())
    .then((textString) => {
      let galleries = JSON.parse(textString);
      galleries.sort((a, b) => a.galleryOrder - b.galleryOrder);
      galleries.forEach((gallery) => {
        if (
          gallery.galleryName == "Paintings" ||
          gallery.galleryName == "WaterColors"
        ) {
          createGallery(gallery);
          displayPaintingsByGallery(gallery.galleryName, true);
        }
      });
    });
}

function createGallery(gallery) {
  console.log(gallery);
  let elementGallery = document.createElement("div");
  elementGallery.classList.add("gallery");

  let elementGalleryTitle = document.createElement("div");
  elementGalleryTitle.classList.add("galleryTitle");
  elementGalleryTitle.innerHTML = gallery.galleryTitle;

  let elementGalleryPaintings = document.createElement("div");
  elementGalleryPaintings.classList.add(gallery.class);
  elementGalleryPaintings.id = gallery.galleryName;

  elementGallery.appendChild(elementGalleryTitle);
  elementGallery.appendChild(elementGalleryPaintings);
  elementGalleries.appendChild(elementGallery);
}

function displayPaintingsByGallery(galleryName, useGalleries) {
  fetch(`./json/paintings.json`)
    .then((response) => response.text())
    .then((textString) => {
      let paintings = JSON.parse(textString);
      paintings.sort((a, b) => a.displayOrder - b.displayOrder);
      let filteredGalleryPaintings = [];
      paintings.forEach((painting) => {
        if (useGalleries === true) {
          if (painting.galleryName == galleryName)
            filteredGalleryPaintings.push(painting);
        } else {
          filteredGalleryPaintings.push(painting);
        }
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

        let elementPaintingInfoSize = document.createElement("div");
        elementPaintingInfoSize.classList.add("paintingInfoSize");

        elementPaintingImage.classList.add("paintingImage");
        let filename = painting.filename;
        elementPaintingImage.style.backgroundImage = `url(working_img/${filename})`;
        elementPaintingImage.addEventListener("click", (event) => {
          displayModal(filename);
        });
        elementPaintingInfoName.innerHTML = painting.paintingName;

        if (painting.price == 0) {
          elementPaintingInfoPrice.innerHTML = `Sold`;
          elementPaintingInfoPrice.style.color = "red";
        } else {
          elementPaintingInfoPrice.innerHTML = `$ ${painting.price}`;
        }

        let paintingDimensions = `${painting.width} x ${painting.height}`;

        if (
          painting.width == 0 ||
          painting.height == 0 ||
          painting.width == undefined ||
          painting.height == undefined ||
          painting.width == null ||
          painting.height == null
        ) {
          paintingDimensions = "-";
        }

        elementPaintingInfoSize.innerHTML = paintingDimensions;
        elementPaintingInfo.appendChild(elementPaintingInfoName);
        elementPaintingInfo.appendChild(elementPaintingInfoSize);
        elementPaintingInfo.appendChild(elementPaintingInfoPrice);

        elementPainting.appendChild(elementPaintingImage);
        elementPainting.appendChild(elementPaintingInfo);
        elementGallery.appendChild(elementPainting);
      });
    });
}

function insertPaintings(paintings) {
  for (let index = 0; index < paintings.length; index = index + 1) {
    let painting = paintings[index];
    let divPainting = document.createElement("div");
    divPainting.classList.add("paintingImage");
    let paddedNumber = String(paintings[index].number).padStart(3, "0");
    let filename = "photo_" + paddedNumber;
    let filenameUrl = `url(working_img/${filename}.jpg)`;
    divPainting.style.backgroundImage = filenameUrl;
    divPainting.addEventListener("click", () => {
      displayModal(filenameUrl);
    });
    elementGalleryPaintings.appendChild(divPainting);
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

function scrollToElementBottom(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    console.log(element);
    element.scrollTop = element.scrollHeight;
  }
}

function getWidth() {
  return Math.max(
    document.body.scrollWidth,
    document.documentElement.scrollWidth,
    document.body.offsetWidth,
    document.documentElement.offsetWidth,
    document.documentElement.clientWidth
  );
}

function getHeight() {
  return Math.max(
    document.body.scrollHeight,
    document.documentElement.scrollHeight,
    document.body.offsetHeight,
    document.documentElement.offsetHeight,
    document.documentElement.clientHeight
  );
}
