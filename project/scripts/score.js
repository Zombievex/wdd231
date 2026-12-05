const savedGames = JSON.parse(localStorage.getItem("savedGames")) || [];

const scoresList = document.querySelector("#scores-list");

savedGames.sort((a, b) => b.score - a.score);

savedGames.forEach(game => {
    const values = [
        game.score,
        game.difficulty,
        game.length,
        `${game.accuracy}%`,
        game.totalAnswered
    ];

    values.forEach(value => {
        const cell = document.createElement("div");
        cell.classList.add("score-cell");
        cell.textContent = value;

        scoresList.appendChild(cell);
    });
});