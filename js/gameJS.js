//ניחושים
let guess = [];
let formula = [];
let countGuess = 1;
let finalTime = 0;
let allAudios = [];

const playerName = localStorage.getItem("playerName");
const level = localStorage.getItem("levelPlayer");

let feedbackResult = ["empty", "empty", "empty", "empty"];
let buttons = document.querySelectorAll(".btn-tube");




const allColorsConst = [
  ["../images/red_tube.png", "#fb5f63"],
  ["../images/blue_tube.png", "#5f71fb"],
  ["../images/green_tube.png", "#5ffb8b"],
  ["../images/yellow_tube.png", "#f6fb5f"],
  ["../images/purple_tube.png", "#e05ffb"],
  ["../images/orange_tube.png", "#ffce3a"],
  ["../images/pink_tube.png", "#fb5faf"],
  ["../images/light_blue_tube.png", "#5ff9fb"],
];
let allColors = [];

let checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", endTrying);

let fillSound = new Audio("../sounds/fill_1.wav");
let ClapSound = new Audio("../sounds/applause-01.mp3");
allAudios.push(ClapSound);
allAudios.push(fillSound);



const errorsTable = document.getElementById("errorsTable");
let secondsPassed = 0;
let timerInterval;




//אירועים לכפתורים העגולים הצידיים

const btnins = document.getElementById("instruction");
const hiddenDiv = document.getElementById("hidden-div");
btnins.addEventListener("click", () => {
  hiddenDiv.classList.toggle("show");
});


const musicButton = document.getElementById("music");
let musicOn = true;

musicButton.addEventListener("click", () => {
  musicOn = !musicOn;

  if (musicOn) {
    musicButton.style.backgroundImage = 'url("../images/icon-music.png")';
    enableAllAudio();
  } else {
    musicButton.style.backgroundImage = 'url("../images/icon-unmusic.png")';
    disableAllAudio();
  }
});

document.getElementById("home").addEventListener("click", () => {
  window.location.href = "../html/homePage.html";
});

function disableAllAudio() {
  allAudios.forEach(audio => {
    audio.pause();
    audio.muted = true;
  });
}

function enableAllAudio() {
  allAudios.forEach(audio => {
    audio.muted = false;
  });
}


//יצירת הכפתורים דינאמית בהתאם לרמה הרצויה
function createButtons(colorArray) {
  const container = document.getElementById("buttonContainer");
  container.innerHTML = "";

  colorArray.forEach(([imgSrc, color], index) => {
    const button = document.createElement("button");
    button.classList.add("btn-tube");
    button.setAttribute("data-color", color);

    const img = document.createElement("img");
    img.src = imgSrc;
    img.alt = `בחירה ${index + 1}`;

    button.appendChild(img);
    button.disabled = false;
    button.addEventListener("click", tubeClick);
    
    container.appendChild(button);
  });
}

function buildFullButtonRow() {
  allColors = [...allColorsConst];
  createButtons(allColors);
}

function buildShort6ButtonRow() {
    allColors = allColorsConst.slice(0, 6);
  createButtons(allColors);

}

function buildShort4ButtonRow() {
   allColors = allColorsConst.slice(0, 4);
  createButtons(allColors);
}

//יצירת כוכבים

let currentStars = 8-countGuess +1;

function createStars() {
  const starsContainer = document.getElementById("stars-container");
  starsContainer.innerHTML = "";
  for (let i = 0; i < currentStars; i++) {
    const star = document.createElement("div");
    star.classList.add("star");
    starsContainer.appendChild(star);
  }
}


//טיימר

function startTimer() {
  if (timerInterval !== null) {
    clearInterval(timerInterval); 
  }
  timerInterval = setInterval(() => {
    secondsPassed++;
    document.getElementById("timer").textContent = formatTime(secondsPassed);
  }, 1000);
}

function stopTimer() {
  clearInterval(timerInterval);
}

function formatTime(seconds) {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return (
    mins.toString().padStart(2, "0") + ":" + secs.toString().padStart(2, "0")
  );
}


//התחלת משחק ויצירת פורמולה לניחוש
startGame();

function startGame() {
  secondsPassed = 0;
  startTimer();
  console.log('start game');

 

  if (level === "קשה") buildFullButtonRow();
  else if(level === "בינוני") buildShort6ButtonRow();
  else buildShort4ButtonRow();
  let buttons2 = document.querySelectorAll(".btn-tube");

  
  checkButton.disabled = true;

  if (countGuess > 1) {
    while (errorsTable.children.length > 1) {
      errorsTable.removeChild(errorsTable.children[1]);
      const text_count_guess2 = document.getElementById("count-guess");
      text_count_guess2.textContent = 0 + "/8";
    }
  }
  countGuess = 1;
  currentStars = 8-countGuess +1;
  
  createStars();
  createFormula();
}

function createFormula() {
  let shuffled = shuffleArray(allColors);
  formula = shuffled.slice(0, 4);
  console.log(formula);
}

function shuffleArray(array) {
  let copy = [...array];

  for (let i = copy.length - 1; i > 0; i--) {
    let j = Math.floor(Math.random() * (i + 1));
    let temp = copy[i];
    copy[i] = copy[j];
    copy[j] = temp;
  }

  return copy;
}




//אירועים לכפתורי המבחנה
let filledCount = 0;
let img;

let parts = Array.from(document.querySelectorAll(".fill")).reverse();


function tubeClick(event) {
  console.log("hi" + filledCount);
  if (filledCount >= 4) {
    buttons.forEach((button) => {
      button.disabled = false;
    });
    return;
  }
  btn = event.currentTarget;
  color = btn.dataset.color;
  parts[filledCount].style.backgroundColor = color;
  let id = parts[filledCount].id;
  startFill(id);
  btn.disabled = true;
  img = btn.querySelector("img");
  if (img) {
    img.classList.add("bright");
  }
  guess[filledCount] = [img.getAttribute("src"), color];
  console.log(guess[filledCount]);
  filledCount++;
  if (filledCount == 4) {
    checkButton.disabled = false;
  }
}

//מילוי מבחנה


function startFill(nameID) {
  fillSound.currentTime = 0;
  fillSound.play();
  fill = document.getElementById(nameID);
  let height = 100;
  fill.style.height = height + "%";
}

// כפתור בדוק פורמולה - איפוס ניסוי והכנסה לעמודת הניסויים
function endTrying() {
  countGuess++;

  checkButton.disabled = true;

  filledCount = 0;

  let buttons = document.querySelectorAll(".btn-tube");
  buttons.forEach((button) => {
    button.disabled = false;
  });
  parts.forEach((part) => {
    part.style.height = 0;
    part.style.backgroundColor = "transparent";
  });

  buttons.forEach((button) => {
    img = button.querySelector("img");
    if (img) {
      img.classList.remove("bright");
    }
  });
  checkFormula();
}

let flug;
function checkFormula() {
  flug = true;
  let i = 0;
  for (let i = 0; i < 4; i++) {
    console.log(guess[i] + " guess, " + formula[i] + " formula");
    if (guess[i][1] !== formula[i][1]) {
      flug = false;
      break;
    }
  }
  console.log(flug);
  if (flug) winner();
  else lost();
}
//אם הצליח לגלות את הנוסחה
function winner() {
  stopTimer();
  finalTime = formatTime(secondsPassed);
  ClapSound.currentTime = 0;
  ClapSound.play();
  confety();
}

//אם הפסיד
function lost() {
  getArrHint();
  newTryig();
}

function newTryig() {
  guess = [];
  filledCount = 0;

  parts.forEach((part) => {
    part.style.height = "0";
    part.style.backgroundColor = "transparent";
  });

  // החזרת הכפתורים להפעלה
  buttons.forEach((button) => {
    button.disabled = false;
    let img = button.querySelector("img");
    if (img) {
      img.classList.remove("bright");
    }
  });
}

//טבלת הניחושים

// צבעים של הבחירה
let colorSources = [];
function copyMatToArray(copy_array, paste_array) {
  for (let i = 0; i < copy_array.length; i++) {
    paste_array[i] = [];
    paste_array[i] = copy_array[i][0];
  }
}
//יוצר העיגולים
function getArrHint() {
  const result = analyzeGuess();
  console.log(result);
  feedbackResult = [];

  for (let i = 0; i < result.inPlace; i++) {
    feedbackResult.push("green");
  }
  for (let i = 0; i < result.inWrongPlace; i++) {
    feedbackResult.push("orange");
  }
  for (let i = 0; i < result.notInFormula; i++) {
    feedbackResult.push("empty");
  }

  shuffleArray(feedbackResult);

  console.log(feedbackResult);
  copyMatToArray(guess, colorSources);
  colorSources.reverse();
  addAttempt(colorSources, feedbackResult);
  //fffffffffffffffff
  if (currentStars > 0) {
    currentStars--;
    createStars();
  }
  //fffffffffffffffffff
}

function addAttempt(colors, feedback) {
  const errorDiv = document.createElement("div");
  errorDiv.classList.add("error", "error-active");

  const header = document.createElement("div");
  header.classList.add("attempt-header");
  header.textContent = `ניסיון מספר ${countGuess - 1}`;
  errorDiv.appendChild(header);

  const content = document.createElement("div");
  content.classList.add("attempt-content");

  const guessRow = document.createElement("div");
  guessRow.classList.add("guess-row");

  colors.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.classList.add("guess-color");
    guessRow.appendChild(img);
  });

  // חלק של הפידבק
  const feedbackWrap = document.createElement("div");
  feedbackWrap.classList.add("feedback-wrop");
  feedback.forEach((type) => {
    const dot = document.createElement("div");
    dot.classList.add("feedback-dot", type);
    feedbackWrap.appendChild(dot);
  });

  content.appendChild(guessRow);
  content.appendChild(feedbackWrap);
  errorDiv.appendChild(content);

  // הוספת הדיב ללוח הניסיונות
  errorsTable.appendChild(errorDiv);

  const text_count_guess = document.getElementById("count-guess");
  text_count_guess.textContent = countGuess - 1 + "/8";
  if (countGuess - 1 == 8) {
    lostTotaly();
  }
}

//הפונקציה שבודקת כמה נכון וכמה לא
function analyzeGuess() {
  let correctPlace = 0;
  let correctColor = 0;

  let guessCopy = [];
  copyMatToArray(guess, guessCopy);
  let formulaCopy = [];
  copyMatToArray(formula, formulaCopy);

  for (let i = 0; i < 4; i++) {
    if (guessCopy[i] === formulaCopy[i]) {
      correctPlace++;
      guessCopy[i] = null;
      formulaCopy[i] = null;
    }
  }

  for (let i = 0; i < 4; i++) {
    if (guessCopy[i] !== null) {
      let index = formulaCopy.indexOf(guessCopy[i]);
      if (index !== -1) {
        correctColor++;
        formulaCopy[index] = null;
      }
    }
  }
  console.log(
    "inPlace: " +
      correctPlace +
      ", inWrongPlace:" +
      correctColor +
      ", notInFormula: " +
      (4 - correctPlace - correctColor)
  );
  return {
    inPlace: correctPlace,
    inWrongPlace: correctColor,
    notInFormula: 4 - correctPlace - correctColor,
  };
}

function lostTotaly() {
  finalTime = formatTime(secondsPassed);

  document.getElementById("overlay").style.display = "block";
  document.getElementById("win-window").style.display = "block";

  document.getElementById("winH").innerHTML = "חבל, " + playerName + " נכשלת! ";
  document.getElementById(
    "attempts-text"
  ).textContent = `הגעת למכסה של 8 ניסיונות`;
  document.getElementById("time-text").textContent = `זמן: ${finalTime}`;

}
//תגובות המדען
//אנימציה לטקסט
function typeText(text, speed = 60) {
  const typed = document.getElementById("typedText");
  const cursor = document.getElementById("cursor");
  let index = 0;

  typed.textContent = "";
  cursor.classList.add("blink");

  const interval = setInterval(() => {
    if (index < text.length) {
      typed.textContent += text.charAt(index);

      index++;
    } else {
      clearInterval(interval);
      cursor.classList.remove("blink");
    }
  }, speed);
}

//confety
function confety() {
  //אפקט הניצחון
  let attempts = countGuess - 1;
  finalTime = formatTime(secondsPassed);


  document.getElementById("overlay").style.display = "block";
  document.getElementById("confetti-canvas").style.display = "block";
  document.getElementById("win-window").style.display = "block";

  document.getElementById("winH").innerHTML = "ניצחת " + playerName+"!";
  document.getElementById("attempts-text").textContent = `ניצחת אחרי ${attempts} ניסיונות`;
  document.getElementById("time-text").textContent = `זמן: ${finalTime}`;

  const canvas = document.getElementById("confetti-canvas");
  const myConfetti = confetti.create(canvas, { resize: true, useWorker: true });

  const duration = 6000;
  const animationEnd = Date.now() + duration;

  function launchConfetti() {
    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();
      if (timeLeft <= 0) {
        clearInterval(interval);
        return;
      }
      const particleCount = 60 * (timeLeft / duration);
      myConfetti({
        particleCount,
        spread: 360,
        startVelocity: 20,
        ticks: 100,
        gravity: 0.4,
        origin: { x: Math.random(), y: Math.random() * 0.7 },
      });
    }, 15);
  }

  launchConfetti();
  document.getElementById("btn-close").addEventListener("click", () => {
    document.getElementById("win-window").style.display = "none";
    document.getElementById("overlay").style.display = "none";

    canvas.style.display = "none";
    startGame();
  });
}
document.getElementById("btn-close").addEventListener("click", () => {
  document.getElementById("win-window").style.display = "none";
  document.getElementById("overlay").style.display = "none";
  startGame();
});


