const land = document.querySelectorAll(".land");
const mouse = document.querySelectorAll(".mouse");
const score = document.querySelector(".score");

let prevLand;
let finish;
let totalScore;

function randomLand(land) {
  const x = Math.floor(Math.random() * land.length);
  const LRandom = land[x];
  if (LRandom == prevLand) {
    return randomLand(land);
  }
  prevLand = LRandom;
  return LRandom;
}

function getRandomTime(min, max) {
  return Math.floor(Math.random() * (max - min) + min);
}

function showmouse() {
  const LRandom = randomLand(land);
  const randomtime = getRandomTime(300, 1000);
  console.log(randomtime);
  LRandom.classList.add("appeared");

  setTimeout(() => {
    LRandom.classList.remove("appeared");
    if (!finish) {
      showmouse(land);
    }
  }, randomtime);
}

function start() {
  finish = false;
  totalScore = 0;
  score.textContent = totalScore;
  showmouse();
  setTimeout(() => {
    finish = true;
  }, 15000);
}

function hit() {
  totalScore++;
  score.textContent = totalScore;
  this.parentNode.classList.remove("appeared");
}

mouse.forEach((m) => {
  m.addEventListener("click", hit);
});
