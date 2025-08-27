// === EDIT THIS SECTION ONLY ===
const steps = [
  {
    question: "Do you really want to see this? 👀",
    options: { yes: "next", no: "C’mon, you just wanna see it right? 😉" }
  },
  {
    question: "Are you absolutely sure? 🤔",
    options: { yes: "confession", no: "Why so mean? Give me a chance 😢" }
  },
  {
    type: "confession",
    question: "Okay… here it is. 💖 I like you, more than a friend ❤️",
    options: { 
      yes: "Best decision ever ✨💕", 
      no: "That’s totally okay ❤️ Our friendship means the world to me."
    }
  }
];
// === END EDITABLE SECTION ===

let step = 0;

// --- GAME LOGIC ---
function showStep() {
  const question = document.getElementById("question");
  const options = document.getElementById("options");
  const current = steps[step];

  question.innerHTML = current.question;

  if (current.type === "confession") {
    options.innerHTML = `
      <button onclick="finalAnswer('yes')">I like you too 💕</button>
      <button onclick="finalAnswer('no')">Let’s just stay friends 🤝</button>
    `;
  } else {
    options.innerHTML = `
      <button onclick="nextStep('yes')">Yes</button>
      <button onclick="nextStep('no')">No</button>
    `;
  }
}

function nextStep(choice) {
  const question = document.getElementById("question");
  const current = steps[step];

  if (choice === "yes") {
    step++; 
    if (step < steps.length) showStep();
  } else {
    question.innerHTML = current.options.no;
  }
}

function finalAnswer(choice) {
  const game = document.getElementById("game");
  if (choice === "yes") {
    game.innerHTML = "<h2>Best decision ever ✨💕</h2>";
    createFloatingHearts();
  } else {
    game.innerHTML = "<h2>That’s totally okay ❤️ Our friendship means the world to me.</h2>";
  }
}

// --- FLOATING HEARTS ---
function createFloatingHearts() {
  for (let i = 0; i < 20; i++) {
    setTimeout(() => {
      const heart = document.createElement("div");
      heart.className = "heart";
      heart.innerHTML = "💖";
      heart.style.left = Math.random() * 100 + "vw";
      heart.style.bottom = "0px";
      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 5000);
    }, i * 200);
  }
}

// Continuous floating hearts
function continuousHearts() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "💖";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.bottom = "0px";
  heart.style.fontSize = (20 + Math.random()*20) + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 7000);
}
setInterval(continuousHearts, 500);

// --- MUSIC USING HOWLER.JS ---
const music = new Howl({
  src: ['betrayal.mp3'], // <-- replace with your own file
  loop: true,
  volume: 0.5
});

const musicButton = document.getElementById("music-toggle");
let musicStarted = false;

musicButton.addEventListener("click", function() {
  if (!musicStarted) {
    music.play();
    musicStarted = true;
    musicButton.innerText = "🎵 Music On/Off";
  } else if (music.playing()) {
    music.pause();
  } else {
    music.play();
  }
});

// Start game
showStep();
