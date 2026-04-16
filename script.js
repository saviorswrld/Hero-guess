
const heroes = [
  { name: "Spider-Man", universe: "Marvel", img: "https://upload.wikimedia.org/wikipedia/en/0/0c/Spiderman50.jpg" },
  { name: "Iron Man", universe: "Marvel", img: "https://upload.wikimedia.org/wikipedia/en/e/e0/Iron_Man_bleeding_edge.jpg" },
  { name: "Batman", universe: "DC", img: "https://upload.wikimedia.org/wikipedia/en/1/17/Batman-BenAffleck.jpg" },
  { name: "Superman", universe: "DC", img: "https://upload.wikimedia.org/wikipedia/en/3/35/Supermanflying.png" },
  { name: "Homelander", universe: "The Boys", img: "https://upload.wikimedia.org/wikipedia/en/5/55/Homelander-The-Boys.jpg" },
  { name: "Invincible", universe: "Invincible", img: "https://upload.wikimedia.org/wikipedia/en/5/58/Invincible_%28character%29.png" },
  { name: "Omni-Man", universe: "Invincible", img: "https://upload.wikimedia.org/wikipedia/en/9/9a/Omni-Man.png" }
];

let hero;

function randomHero() {
  hero = heroes[Math.floor(Math.random() * heroes.length)];
  document.getElementById('heroImg').src = hero.img;
  document.getElementById('universe').innerText = "Universe: " + hero.universe;
  document.getElementById('result').innerText = "";
  document.getElementById('guess').value = "";
}

function checkGuess() {
  const guess = document.getElementById('guess').value.trim().toLowerCase();
  if (guess === hero.name.toLowerCase()) {
    document.getElementById('result').innerText = "✅ Correct!";
  } else {
    document.getElementById('result').innerText = "❌ Wrong! It was " + hero.name;
  }
}

function nextHero() {
  randomHero();
}

randomHero();
