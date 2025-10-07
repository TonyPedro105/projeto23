const words = ["banana", "abacaxi", "programa", "javascript", "computador", "churrasco"];
    let selectedWord = "";
    let guessedLetters = [];
    let wrongGuesses = 0;

    const maxErrors = 6;

    const wordDiv = document.getElementById("word");
    const lettersDiv = document.getElementById("letters");
    const hangmanDiv = document.getElementById("hangman");
    const restartBtn = document.getElementById("restart");

    function startGame() {
      // Reset game state
      selectedWord = words[Math.floor(Math.random() * words.length)];
      guessedLetters = [];
      wrongGuesses = 0;

      updateWordDisplay();
      generateLetterButtons();
      hangmanDiv.textContent = `Erros: ${wrongGuesses}/${maxErrors}`;
      restartBtn.style.display = "none";
    }

    function updateWordDisplay() {
      const display = selectedWord.split("").map(letter => 
        guessedLetters.includes(letter) ? letter : "_"
      ).join(" ");

      wordDiv.textContent = display;

      if (!display.includes("_")) {
        hangmanDiv.textContent = "🎉 Você venceu!";
        endGame();
      }
    }

    function generateLetterButtons() {
      lettersDiv.innerHTML = "";
      const alphabet = "abcdefghijklmnopqrstuvwxyz".split("");

      alphabet.forEach(letter => {
        const button = document.createElement("button");
        button.textContent = letter;
        button.onclick = () => handleGuess(letter, button);
        lettersDiv.appendChild(button);
      });
    }

    function handleGuess(letter, button) {
      button.disabled = true;

      if (selectedWord.includes(letter)) {
        guessedLetters.push(letter);
        updateWordDisplay();
      } else {
        wrongGuesses++;
        hangmanDiv.textContent = `Erros: ${wrongGuesses}/${maxErrors}`;

        if (wrongGuesses >= maxErrors) {
          wordDiv.textContent = selectedWord.split("").join(" ");
          hangmanDiv.textContent = "💀 Você perdeu!";
          endGame();
        }
      }
    }

    function endGame() {
      const buttons = lettersDiv.querySelectorAll("button");
      buttons.forEach(btn => btn.disabled = true);
      restartBtn.style.display = "inline-block";
    }

    startGame();