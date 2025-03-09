let myImgs = [
  { src: "img/automobile.jpg", title: "Automobile" },
  { src: "img/butterfly.jpg", title: "Butterfly" },
  { src: "img/camera.jpg", title: "Camera" },
  { src: "img/clouds.jpg", title: "Clouds" },
  { src: "img/flower.jpg", title: "Flower" },
  { src: "img/food.jpg", title: "Food" },
  { src: "img/hors.jpg", title: "Horse" },
  { src: "img/lotte-world-tower.jpg", title: "Lotte World Tower" },
  { src: "img/mercedes.jpg", title: "Mercedes" },
  { src: "img/motorcycles.jpg", title: "Motorcycles" },
  { src: "img/ocean.jpg", title: "Ocean" },
  { src: "img/red-apple.jpg", title: "Red Apple" },
  { src: "img/sea.jpg", title: "Sea" },
];

function init() {
  renderImageSlider();
}

function renderImageSlider() {
  for (let i = 0; i < myImgs.length; i++) {
    document.getElementById("gallery").innerHTML += `
        <img src="${myImgs[i].src}" class="img-box" onclick="openImage(${i})">
      `;
  }
}

function openImage(i) {
  let imgOverlay = document.getElementById("imgOverlay");
  imgOverlay.innerHTML =``;
  imgOverlay.innerHTML += renderShowImage(i, myImgs);
  imgOverlay.classList.add("img-overlay");
}


function backImage(i) {
  let backImage = (i - 1 + myImgs.length) % myImgs.length;
  openImage(backImage);
}

function forwardImage(i) {
  let forwardImage = (i + 1 + myImgs.length) % myImgs.length;
  openImage(forwardImage);
}

function closeImage() {
  let imgOverlay = document.getElementById("imgOverlay");
  imgOverlay.classList.remove("img-overlay");
  imgOverlay.innerHTML = ``;
}

function toggleOverlay(index) {
  let overlayRef = document.getElementById("imgOverlay");
  overlayRef.classList.toggle("d-none");
}

function closeDialog() {
  let imgOverlay = document.getElementById("imgOverlay");
  imgOverlay.classList.remove("img-overlay");
  imgOverlay.innerHTML = ``;
}
