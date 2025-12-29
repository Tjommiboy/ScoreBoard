let home = document.getElementById("Home-sum");
let guest = document.getElementById("Guest-sum");

let homeScore = 0;
let guestScore = 0;

function homeOne() {
  homeScore += 1;
  home.textContent = homeScore;
}
function homeTwo() {
  homeScore += 2;
  home.textContent = homeScore;
}
function homeThree() {
  homeScore += 3;
  home.textContent = homeScore;
}

function guestOne() {
  guestScore += 1;
  guest.textContent = guestScore;
}
function guestTwo() {
  guestScore += 2;
  guest.textContent = guestScore;
}
function guestThree() {
  guestScore += 3;
  guest.textContent = guestScore;
}

function reset() {
  homeScore = 0;
  guestScore = 0;
  home.textContent = homeScore;
  guest.textContent = guestScore;
}
