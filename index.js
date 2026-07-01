function rollDice() {
  var randomNumber1 = Math.floor(Math.random() * 6) + 1;
  var randomSrc = "images/dice" + randomNumber1 + ".png";

  document.querySelectorAll("img")[0].setAttribute("src", randomSrc);

  var randomNumber2 = Math.floor(Math.random() * 6) + 1;
  var randomSrc = "images/dice" + randomNumber2 + ".png";

  document.querySelectorAll("img")[1].setAttribute("src", randomSrc);

  if (randomNumber1 > randomNumber2) {
    document.querySelector("h1").textContent = "Player 1 Wins 🎖️";
  } else if (randomNumber2 > randomNumber1) {
    document.querySelector("h1").textContent = "Player 2 Wins 🎖️";
  } else {
    document.querySelector("h1").textContent = "Draw !";
  }
}

var btnRoll = document.getElementById("btn-roll");

btnRoll.addEventListener("click", rollDice);
