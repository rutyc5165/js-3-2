//ב1
// let secretWord = "Apple";
// let hiddenWord = "";
// let wrongGuesses = 0;

// function start() {}
// function renderWord() {}
// function renderImage() {}
// function renderKeyboard() {}
// function render() {}
// function chooseLetter(letter) {}

// function start() {
//   hiddenWord = "_".repeat(secretWord.length);
//   wrongGuesses = 0;
//   render();
// }

// function renderWord() {
//   const spacedWord = hiddenWord.split("").join(" ");
//   document.body.innerHTML += `<p>${spacedWord}</p>`;
// }

// function renderImage() {
//   document.body.innerHTML += `<img src="images/${wrongGuesses}.svg" alt="שלב ${wrongGuesses}">`;
// }

// function renderKeyboard() {
//   const startCode = "a".charCodeAt(0);
//   const endCode = "z".charCodeAt(0);

//   for (let code = startCode; code <= endCode; code++) {
//     const letter = String.fromCharCode(code);
//     document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
//   }
// }

// function render() {
//   document.body.innerHTML = "";
//   renderImage();

//   if (hiddenWord !== secretWord && wrongGuesses < 7) {
//     renderWord();
//     renderKeyboard();
//   } else if (hiddenWord === secretWord) {
//     document.body.innerHTML += `<h2>welcome! you cen do it </h2><p>your word is  : ${secretWord}</p>`;
//   } else {
//     document.body.innerHTML += `<h2>ooooooooops!</h2><p>your word is : ${secretWord}</p>`;
//   }
// }

// function chooseLetter(letter) {
//   const lowerSecret = secretWord.toLowerCase();
//   const lowerGuess = letter.toLowerCase();

//   if (!lowerSecret.includes(lowerGuess)) {
//     wrongGuesses++;
//     render();
//     return;
//   }

//   for (let i = 0; i < lowerSecret.length; i++) {
//     if (lowerSecret.charAt(i) === lowerGuess) {
//       const originalChar = secretWord.charAt(i);
//       hiddenWord = hiddenWord.slice(0, i) + originalChar + hiddenWord.slice(i + 1);
//     }
//   }

//   render();
// }

// start();

// ג1
const MS_PER_SECOND = 1000;
const SECONDS_PER_MINUTE = 60;

let secretWord = "Apple";
let hiddenWord = "";
let wrongGuesses = 0;
let startDate = null;
let guessedLetters = [];

function start() {
  hiddenWord = "_".repeat(secretWord.length);
  wrongGuesses = 0;
  startDate = new Date();
  guessedLetters = [];
  render();
}

function secondsFromDate(date) {
  if (!date) return 0;
  const elapsedMs = Date.now() - date.getTime();
  return Math.max(0, Math.floor(elapsedMs / MS_PER_SECOND));
}

function formatDuration(totalSeconds) {
  if (totalSeconds <= 0) {
    return "0 שניות";
  }

  const minutes = Math.floor(totalSeconds / SECONDS_PER_MINUTE);
  const seconds = totalSeconds % SECONDS_PER_MINUTE;
  const parts = [];

  if (minutes === 1) {
    parts.push("דקה");
  } else if (minutes > 1) {
    parts.push(`${minutes} דקות`);
  }

  if (seconds === 1) {
    parts.push("שנייה");
  } else if (seconds > 1) {
    parts.push(`${seconds} שניות`);
  }

  return parts.join(" ו-");
}

function renderWord() {
  const spacedWord = hiddenWord.split("").join(" ");
  document.body.innerHTML += `<p class="word">${spacedWord}</p>`;
}

function renderImage() {
  document.body.innerHTML += `<img class="gallows" src="images/${wrongGuesses}.svg" alt="שלב ${wrongGuesses}">`;
}

function renderKeyboard() {
  const startCode = "a".charCodeAt(0);
  const endCode = "z".charCodeAt(0);

  for (let code = startCode; code <= endCode; code++) {
    const letter = String.fromCharCode(code);
    const isGuessed = guessedLetters.includes(letter);
    const disabledAttr = isGuessed ? "disabled" : "";
    document.body.innerHTML += `<button class="key" onclick="chooseLetter('${letter}')" ${disabledAttr}>${letter}</button>`;
  }
}

function render() {
  document.body.innerHTML = "";
  renderImage();

  if (hiddenWord !== secretWord && wrongGuesses < 7) {
    renderWord();
    renderKeyboard();
  } else if (hiddenWord === secretWord) {
    const durationText = formatDuration(secondsFromDate(startDate));
    document.body.innerHTML += `<h2 class="result win">welcome! you cen do it </h2><p>your word is  : ${secretWord}</p><p>משך המשחק: ${durationText}</p><button class="new-game" onclick="start()">משחק חדש</button>`;
  } else {
    const durationText = formatDuration(secondsFromDate(startDate));
    document.body.innerHTML += `<h2 class="result lose">ooooooooops!</h2><p>your word is : ${secretWord}</p><p>משך המשחק: ${durationText}</p><button class="new-game" onclick="start()">משחק חדש</button>`;
  }
}

function chooseLetter(letter) {
  const lowerGuess = letter.toLowerCase();

  if (guessedLetters.includes(lowerGuess)) {
    return;
  }
  guessedLetters.push(lowerGuess);

  const lowerSecret = secretWord.toLowerCase();
  if (!lowerSecret.includes(lowerGuess)) {
    wrongGuesses++;
    render();
    return;
  }

  let updatedHidden = "";
  for (let i = 0; i < secretWord.length; i++) {
    if (lowerSecret.charAt(i) === lowerGuess) {
      updatedHidden += secretWord.charAt(i);
    } else {
      updatedHidden += hiddenWord.charAt(i);
    }
  }
  hiddenWord = updatedHidden;

  render();
}

// ג2 - מערך מילים ובחירה אקראית בהתחלת משחק
const words = [
  "Apple",
  "Banana",
  "Orange",
  "Lemon",
  "Mango",
  "Grape",
  "Peach",
  "Cherry",
];

function start() {
  const randomIndex = Math.floor(Math.random() * words.length);
  secretWord = words[randomIndex];
  hiddenWord = "_".repeat(secretWord.length);
  wrongGuesses = 0;
  startDate = new Date();
  guessedLetters = [];
  render();
}

start();