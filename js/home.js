
const buttons = document.querySelectorAll(".difficulty-buttons button");
let level = "";

const img = document.getElementById("swapping-image");
const image1 = "../images/LabGame1.png";
const image2 = "../images/LabGame2.png";

function swapBriefly() {
  img.src = image2;
  setTimeout(() => {
    img.src = image1;
  }, 150);
}

setInterval(swapBriefly, 3000);


buttons.forEach((button) => {
  button.addEventListener("click", () => {
    buttons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");
    level = button.dataset.level;
  });
});

document.querySelector(".play-btn").addEventListener("click", () => {
  const name = document.getElementById("player-name").value.trim();
  if (name === "" || level === "") {
    alert("אנא הזיני שם ובחרי רמה לפני התחלת המשחק!");
    return;
  }

  localStorage.setItem("playerName", name);
  localStorage.setItem("levelPlayer", level);

  window.location.href = "../html/LabGame.html";
});

const btn = document.querySelector(".instructions-btn");
const hiddenDiv = document.getElementById("hidden-div");

btn.addEventListener("click", () => {
  hiddenDiv.classList.toggle("show");
});