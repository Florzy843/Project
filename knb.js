const startBtn = document.getElementById("startBtn");
const gameContainer = document.getElementById("gameContainer");
const result = document.getElementById("result");

const choices = [
    { name: "Камень", image: "🪨" },
    { name: "Ножницы", image: "✂️" },
    { name: "Бумага", image: "📄" }
];

startBtn.addEventListener("click", () => {
    startBtn.hidden = true;
    showChoices();
});

function showChoices() {
    gameContainer.replaceChildren();
    result.replaceChildren();

    choices.forEach((choice) => {
        const button = document.createElement("button");
        button.className = "choice-button";
        button.type = "button";
        button.setAttribute("aria-label", choice.name);
        button.innerHTML = `
            <span class="choice-button-image" aria-hidden="true">${choice.image}</span>
            <span>${choice.name}</span>
        `;
        button.addEventListener("click", () => playRound(choice));
        gameContainer.appendChild(button);
    });
}

function playRound(playerChoice) {
    const computerChoice = choices[Math.floor(Math.random() * choices.length)];

    let outcome;
    if (playerChoice.name === computerChoice.name) {
        outcome = "Ничья!";
    } else if (
        (playerChoice.name === "Камень" && computerChoice.name === "Ножницы") ||
        (playerChoice.name === "Ножницы" && computerChoice.name === "Бумага") ||
        (playerChoice.name === "Бумага" && computerChoice.name === "Камень")
    ) {
        outcome = "Вы победили!";
    } else {
        outcome = "Компьютер победил!";
    }

    gameContainer.replaceChildren();

    const board = document.createElement("div");
    board.className = "versus-board";
    board.setAttribute("aria-label", "Вы против компьютера");
    board.innerHTML = `
        <div class="versus-side">
            <span class="side-label">Вы</span>
            <span class="versus-image" role="img" aria-label="${playerChoice.name}">${playerChoice.image}</span>
            <span class="side-choice">${playerChoice.name}</span>
        </div>
        <span class="versus-label" aria-label="против">VS</span>
        <div class="versus-side">
            <span class="side-label">Компьютер</span>
            <span class="versus-image" role="img" aria-label="${computerChoice.name}">${computerChoice.image}</span>
            <span class="side-choice">${computerChoice.name}</span>
        </div>
    `;

    const outcomeHeading = document.createElement("h2");
    outcomeHeading.className = "outcome";
    outcomeHeading.textContent = outcome;

    const againButton = document.createElement("button");
    againButton.id = "againBtn";
    againButton.className = "primary-button";
    againButton.type = "button";
    againButton.textContent = "Играть ещё раз";
    againButton.addEventListener("click", showChoices);

    result.replaceChildren(board, outcomeHeading, againButton);
}
