const startScreen = document.querySelector("#start-screen");
const gameScreen = document.querySelector("#game-screen");

const startButton = document.querySelector("#start-button");
const timerDisplay = document.querySelector("#timer");
const scoreDisplay = document.querySelector("#score");

let timeLeft = 300;
let score = 0;
let timerInterval = null;

let totalAnswered = 0;
let correctAnswered = 0;
let incorrectAnswered = 0;

function startGame() {
    // Switch screens
    startScreen.hidden = true;
    gameScreen.hidden = false;

    // Reset game
    const length = document.querySelector("#length").value;

    if (length === "short") {
        timeLeft = 30;
    } else if (length === "long") {
        timeLeft = 300;
    } else {
        timeLeft = 120;
    }
    score = 0;
    totalAnswered = 0;
    correctAnswered = 0;
    incorrectAnswered = 0;

    timerDisplay.textContent = `Time: ${timeLeft}`;
    scoreDisplay.textContent = `Score: ${score}`;

    // Start countdown
    clearInterval(timerInterval);

    timerInterval = setInterval(() => {
        timeLeft--;

        timerDisplay.textContent = `Time: ${timeLeft}`;

        if (timeLeft <= 0) {
            endGame();
        }
    }, 1000);

    showRandomProduct();
}

function endGame() {
    clearInterval(timerInterval);
    timerInterval = null;

    saveGame();

    gameScreen.hidden = true;
    startScreen.hidden = false;

    startButton.textContent = "Play Again";

    alert(`Time's up! Final score: ${score}`);
}

startButton.addEventListener("click", startGame);



let currentProduct = null;

async function loadProducts() {
    const response = await fetch("https://dummyjson.com/products?limit=100");
    const data = await response.json();

    products = data.products;
}

let givenPrice = 0;

function showRandomProduct() {
    const randomIndex = Math.floor(Math.random() * products.length);
    currentProduct = products[randomIndex];

    document.querySelector("#item-name").textContent = currentProduct.title;
    document.querySelector("#item-image").src = currentProduct.thumbnail;
    document.querySelector("#item-image").alt = currentProduct.title;

    givenPrice = priceModifier(currentProduct.price);

    document.querySelector("#given-price").textContent =
        "Given Price: $" + givenPrice.toFixed(2);
}


function priceModifier() {
    let realPrice = currentProduct.price;

    const difficulty = document.querySelector("#difficulty").value;

    let minDifference;
    let maxDifference;

    if (difficulty === "easy") {
        minDifference = 0.50;
        maxDifference = 0.80;
    } else if (difficulty === "medium") {
        minDifference = 0.30;
        maxDifference = 0.50;
    } else {
        minDifference = 0.10;
        maxDifference = 0.30;
    }

    const difference = Math.random() * (maxDifference - minDifference) + minDifference;

    const direction = Math.random() < 0.5 ? -1 : 1;

    let price = realPrice * (1 + difference * direction);

    price = Math.round(price * 100) / 100;

    // If price is accidently the real price
    if (price === realPrice) {
        price += direction * 0.01;
        price = Math.round(price * 100) / 100;
    }

    return price;
}

function checkGuess(guess) {
    const realPrice = currentProduct.price;

    const correctAnswer = realPrice > givenPrice ? "higher" : "lower";

    const difficulty = document.querySelector("#difficulty").value;

    // Get scores for passing/failing
    let correct;
    let fail;
    if (difficulty === "easy") {
        correct = 5;
        fail = 6;
    } else if (difficulty === "medium") {
        correct = 10;
        fail = 15;
    } else {
        correct = 20;
        fail = 50;
    }

    totalAnswered++;

    if (guess === correctAnswer) {
        score += correct;
        correctAnswered++;
        document.querySelector("#score").textContent = `Score: ${score}`;
        console.log("Correct!");
    } else {
        score -= fail;
        incorrectAnswered++;
        document.querySelector("#score").textContent = `Score: ${score}`;
        console.log("Incorrect!");
    }

    showRandomProduct();
}

document.querySelector("#higher-button").addEventListener("click", () => {
    checkGuess("higher");
});

document.querySelector("#lower-button").addEventListener("click", () => {
    checkGuess("lower");
});

let products = [];

loadProducts();


function saveGame() {
    const difficulty = document.querySelector("#difficulty").value;
    const length = document.querySelector("#length").value;

    const accuracy = totalAnswered > 0
        ? (correctAnswered / totalAnswered) * 100
        : 0;

    const gameData = {
        score: score,
        difficulty: difficulty,
        length: length,
        totalAnswered: totalAnswered,
        correctAnswered: correctAnswered,
        incorrectAnswered: incorrectAnswered,
        accuracy: Number(accuracy.toFixed(2)),
        date: new Date().toISOString()
    };

    const savedGames = JSON.parse(localStorage.getItem("savedGames")) || [];

    savedGames.push(gameData);

    localStorage.setItem("savedGames", JSON.stringify(savedGames));
}



function displayHighScore() {
    const savedGames = JSON.parse(localStorage.getItem("savedGames")) || [];

    const highScore = savedGames.length > 0
        ? Math.max(...savedGames.map(game => game.score))
        : 0;

    document.querySelector("#highscore").textContent =
        `High Score: ${highScore}`;
}

displayHighScore();