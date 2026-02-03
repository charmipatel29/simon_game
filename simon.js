var buttonColors = ["red", "blue", "green", "yellow"];
var gamePattern = [];
var userPattern = [];
var started = false;
var level = 0;

document.addEventListener("keydown", function () {
  if (!started) {
    started = true;
    nextLevel();
  }
});

function handleUserClick(color) {
  if (!started) return;

  userPattern.push(color);
  animatePress(color);
  checkAnswer(userPattern.length - 1);
}

function checkAnswer(index) {
  if (gamePattern[index] === userPattern[index]) {
    if (userPattern.length === gamePattern.length) {
      setTimeout(nextLevel, 800);
    }
  } else {
    gameOver();
  }
}

function nextLevel() {
  userPattern = [];
  level++;
  document.getElementById("level-title").innerText = "Level " + level;

  var randomColor = buttonColors[Math.floor(Math.random() * 4)];
  gamePattern.push(randomColor);

  setTimeout(function () {
    animatePress(randomColor);
  }, 400);
}

function animatePress(color) {
  var btn = document.getElementById(color);
  btn.classList.add("pressed");

  setTimeout(function () {
    btn.classList.remove("pressed");
  }, 150);
}

function gameOver() {
  document.getElementById("level-title").innerText =
    "Game Over. Press Any Key to Restart";

  document.body.classList.add("game-over-effect");

  setTimeout(function () {
    document.body.classList.remove("game-over-effect");
  }, 400);

  startOver();
}

function startOver() {
  level = 0;
  gamePattern = [];
  started = false;
}
