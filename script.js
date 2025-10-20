const images = [
  { name: "Banane", url: "images/banane.png" },
  { name: "Bateau", url: "images/bateau.png" },
  { name: "Chien", url: "images/chien.png" },
  { name: "Couverts", url: "images/couverts.png" },
  { name: "Ordinateur", url: "images/ordinateur.png" },
  { name: "Pomme", url: "images/pomme.png" },
  { name: "Souris", url: "images/souris.png" },
  { name: "Table", url: "images/table.png" },
  { name: "Tirelire", url: "images/tirelire.png" },
  { name: "Voiture", url: "images/voiture.png" },
];

let level = 1;
let shownImages = [];
let shownNames = [];
const container = document.getElementById("image-container");
const nameContainer = document.getElementById("name-container");
const status = document.getElementById("status");
const input = document.getElementById("userInput");
const btn = document.getElementById("submitBtn");
const explication = document.getElementById("explanation");
const startBtn = document.getElementById("startBtn");
const gameDiv = document.getElementById("game");
const userZone = document.getElementsByClassName("userZone");
const TryAgainBtn = document.createElement("button");
TryAgainBtn.textContent = "Try Again";
TryAgainBtn.className = "btn";

startBtn.addEventListener("click", () => {
  startGame();
});

function startGame() {
  explication.style.display = "none";
  gameDiv.style.display = "block";
  status.textContent = "";
  shownImages = [];
  shownNames = [];
  level = 1;
  nextRound();
}

function nextRound() {
  container.innerHTML = "";
  nameContainer.innerHTML = "";
  input.value = "";

  for (let i = 0; i < userZone.length; i++) {
    userZone[i].style.display = "none"; // Display
  }
  status.textContent = "Memorize the images and names!";
  // Add 2 new images each round
  const newImages = images.slice(shownImages.length, shownImages.length + 2);
  shownImages = [...shownImages, ...newImages];

  //Add names to name container
  const newNames = images.slice(shownNames.length, shownNames.length + 2);
  shownNames = [...shownNames, ...newNames];

  // Show all images in the current round
  shownImages.forEach((img) => {
    const el = document.createElement("img");
    el.src = img.url;
    el.alt = img.name;
    container.appendChild(el);
  });
  shownNames.forEach((na) => {
    const el = document.createElement("p");
    el.textContent = na.name;
    nameContainer.appendChild(el);
  });

  //   Hide after 3 seconds
  setTimeout(() => {
    container.innerHTML = "";
    nameContainer.innerHTML = "";
    for (let i = 0; i < userZone.length; i++) {
      userZone[i].style.display = "inline-block"; // Display
    }
    status.textContent = `Now type the image names in order (level ${level})`;
  }, 3000);
}

btn.addEventListener("click", () => {
  const userAnswer = input.value.trim().toLowerCase().split(" ");
  const correctAnswer = shownImages.map((img) => img.name.toLowerCase());

  if (JSON.stringify(userAnswer) === JSON.stringify(correctAnswer)) {
    if (shownImages.length >= 10) {
      status.textContent = "🎉 You win! Excellent memory!";
    } else {
      level++;
      status.textContent = "✅ Correct! Next round...";
      setTimeout(nextRound, 1500);
    }
  } else {
    status.textContent = "❌ Game over!";
    for (let i = 0; i < userZone.length; i++) {
      userZone[i].style.display = "none"; // Display
    }
    gameDiv.appendChild(TryAgainBtn);
  }
});

TryAgainBtn.addEventListener("click", () => {
  gameDiv.removeChild(TryAgainBtn);
  startGame();
});
