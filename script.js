const delay = (ms) => new Promise((res) => setTimeout(res, ms));
let audioContext;
let analyser;
let microphone;
let isBlowing = false;

function startExperience() {
  // Hide Start Screen
  document.getElementById("start-overlay").style.opacity = "0";
  setTimeout(() => {
    document.getElementById("start-overlay").style.display = "none";
  }, 500);

  // Play Music
  const music = document.getElementById("bgMusic");
  music.volume = 0.5;
  music.play().catch((e) => console.log("Audio play failed"));

  // Start Sequence
  runSequence();
}

async function runSequence() {
  // Slide 1
  await delay(2000);
  document.getElementById("slide1").classList.remove("active");

  // Slide 2
  document.getElementById("slide2").classList.add("active");
  await delay(2500);
  document.getElementById("slide2").classList.remove("active");

  // Slide 3: WhatsApp
  document.getElementById("slide3").classList.add("active");
  await delay(1000);
  document.getElementById("wa1").classList.add("show");
  await delay(2000);
  document.getElementById("wa2").classList.add("show");
  await delay(2000);
  document.getElementById("wa3").classList.add("show");
  await delay(2500);
  document.getElementById("wa4").classList.add("show");
  await delay(3000);
  document.getElementById("slide3").classList.remove("active");

  // Slide 4
  document.getElementById("slide4").classList.add("active");
  await delay(3000);
  document.getElementById("slide4").classList.remove("active");

  // Slide 5
  document.getElementById("slide5").classList.add("active");
  await delay(3000);
  document.getElementById("slide5").classList.remove("active");

  // Slide 6: Photo Reveal
  document.getElementById("slide6").classList.add("active");
  await delay(500);
  document.getElementById("finalPhoto").classList.add("clear");
  document.getElementById("finalText").classList.add("show");
  smallConfetti(2000);
  await delay(5000);

  // Transition to Cake Page
  transitionToCake();
}

function transitionToCake() {
  const intro = document.getElementById("intro-sequence");
  const cake = document.getElementById("cake-page");

  intro.style.opacity = "0";
  setTimeout(() => {
    intro.style.display = "none";
    cake.classList.add("visible");
    setupMicrophone();
  }, 1000);
}

async function setupMicrophone() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      audio: true,
      video: false,
    });
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    analyser = audioContext.createAnalyser();
    microphone = audioContext.createMediaStreamSource(stream);
    microphone.connect(analyser);
    analyser.fftSize = 256;

    detectBlow();
  } catch (err) {
    console.log("Microphone access denied or not available", err);
  }
}

function detectBlow() {
  if (isBlowing) return;

  const bufferLength = analyser.frequencyBinCount;
  const dataArray = new Uint8Array(bufferLength);

  function check() {
    if (isBlowing) return;
    analyser.getByteFrequencyData(dataArray);

    let sum = 0;
    for (let i = 0; i < bufferLength; i++) {
      sum += dataArray[i];
    }
    let average = sum / bufferLength;

    if (average > 40) {
      blowOut();
    } else {
      requestAnimationFrame(check);
    }
  }
  check();
}

function blowOut() {
  if (isBlowing) return;
  isBlowing = true;

  // Remove Flame
  const flame = document.getElementById("flame");
  flame.classList.add("out");

  // Change Text
  document.getElementById("instruction").innerText = "🎉 سنة حلوة يا جميل 🎉";
  document.getElementById("manualBtn").style.display = "none";

  // Change Background
  document.body.style.backgroundColor = "#2c1e31";
  const message = document.getElementById("message");
  message.classList.add("show-message");

  // Confetti
  fireConfetti();

  // Stop microphone
  if (audioContext) audioContext.close();
}

function smallConfetti(duration) {
  var end = Date.now() + duration;
  (function frame() {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0 },
      colors: ["#FF69B4", "#FFD700", "#87CEEB"],
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1 },
      colors: ["#FF69B4", "#FFD700", "#87CEEB"],
    });
    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

function fireConfetti() {
  var duration = 5 * 1000;
  var animationEnd = Date.now() + duration;
  var defaults = {
    startVelocity: 30,
    spread: 360,
    ticks: 60,
    zIndex: 0,
  };

  var random = function (min, max) {
    return Math.random() * (max - min) + min;
  };

  var interval = setInterval(function () {
    var timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    var particleCount = 50 * (timeLeft / duration);
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: random(0.1, 0.3), y: Math.random() - 0.2 },
      }),
    );
    confetti(
      Object.assign({}, defaults, {
        particleCount,
        origin: { x: random(0.7, 0.9), y: Math.random() - 0.2 },
      }),
    );
  }, 250);
}
