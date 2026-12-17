//ב1
let secretWord = "Apple";
let hiddenWord = "";
let wrongGuesses = 0;

function start() {}
function renderWord() {}
function renderImage() {}
function renderKeyboard() {}
function render() {}
function chooseLetter(letter) {}

function start() {
  hiddenWord = "_".repeat(secretWord.length);
  wrongGuesses = 0;
  render();
}

function renderWord() {
  const spacedWord = hiddenWord.split("").join(" ");
  document.body.innerHTML += `<p>${spacedWord}</p>`;
}

function renderImage() {
  document.body.innerHTML += `<img src="images/${wrongGuesses}.svg" alt="שלב ${wrongGuesses}">`;
}

function renderKeyboard() {
  const startCode = "a".charCodeAt(0);
  const endCode = "z".charCodeAt(0);

  for (let code = startCode; code <= endCode; code++) {
    const letter = String.fromCharCode(code);
    document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
  }
}

function render() {
  document.body.innerHTML = "";
  renderImage();

  if (hiddenWord !== secretWord && wrongGuesses < 7) {
    renderWord();
    renderKeyboard();
  } else if (hiddenWord === secretWord) {
    document.body.innerHTML += `<h2>welcome! you cen do it </h2><p>your word is  : ${secretWord}</p>`;
  } else {
    document.body.innerHTML += `<h2>ooooooooops!</h2><p>your word is : ${secretWord}</p>`;
  }
}

function chooseLetter(letter) {
  const lowerSecret = secretWord.toLowerCase();
  const lowerGuess = letter.toLowerCase();

  if (!lowerSecret.includes(lowerGuess)) {
    wrongGuesses++;
    render();
    return;
  }

  for (let i = 0; i < lowerSecret.length; i++) {
    if (lowerSecret.charAt(i) === lowerGuess) {
      const originalChar = secretWord.charAt(i);
      hiddenWord = hiddenWord.slice(0, i) + originalChar + hiddenWord.slice(i + 1);
    }
  }

  render();
}

start();
