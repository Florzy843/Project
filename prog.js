
const startBtn = document.getElementById("startBtn");
const gameContainer = document.getElementById("gameContainer");
const result = document.getElementById("result");

const choices = ["Камень", "Ножницы", "Бумага"];

startBtn.addEventListener("click", function () {
    startBtn.style.display = "none";
    showChoices();
});

function showChoices() {
    gameContainer.innerHTML = "";
    result.innerHTML = "";

    for (let i = 0; i < choices.length; i++) {
        const btn = document.createElement("button");
        btn.textContent = choices[i];
        btn.style.margin = "5px";

        btn.addEventListener("click", function () {
            const playerChoice = choices[i];
            const randomIndex = Math.floor(Math.random() * choices.length);
            const computerChoice = choices[randomIndex];

            gameContainer.innerHTML = "";

            let outcome = "";

            if (playerChoice === computerChoice) {
                outcome = "Ничья!";
            }
            else if (
                (playerChoice === "Камень" && computerChoice === "Ножницы") ||
                (playerChoice === "Ножницы" && computerChoice === "Бумага") ||
                (playerChoice === "Бумага" && computerChoice === "Камень")
            ) {
                outcome = "Вы победили!";
            }
            else {
                outcome = "Компьютер победил!";
            }

            result.innerHTML = `
                <h2>${outcome}</h2>
                <p>Ваш выбор: ${playerChoice}</p>
                <p>Выбор компьютера: ${computerChoice}</p>
            `;

            result.innerHTML += `
    <br><br>
    <button id="againBtn">Играть ещё раз</button>
`;

            document.getElementById("againBtn").addEventListener("click", function () {
                showChoices();
            });
        });

        gameContainer.appendChild(btn);
    }
}
