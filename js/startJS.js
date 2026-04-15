
const img = document.getElementById("swapping-image");
const image1 = "images/LabGame1.png";
const image2 = "images/LabGame2.png";

function swapBriefly() {
  img.src = image2;
  setTimeout(() => {
    img.src = image1;
  }, 150);
}

setInterval(swapBriefly, 2000);

const button = document.querySelector(".custom-button");
button.addEventListener("click", () => {
  window.location.href = "html/homePage.html";
});