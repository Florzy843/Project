const holes = document.querySelectorAll('.hole');
const scoreBoard = document.getElementById('score');
const timeBoard = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
        
let lastHole;
let isPlaying = false; // Флаг, идет ли сейчас игра
let score = 0;
let countdown;
let peepTimeout; // Ссылка на таймер появления хомяка

function randomTime(min, max) { return Math.round(Math.random() * (max - min) + min); }

function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === lastHole) return randomHole(holes);
    lastHole = hole;
    return hole;
}

function peep() {
    if (!isPlaying) return; // Останавливаем цикл, если игра завершена

    const time = randomTime(500, 1100);
    const hole = randomHole(holes);
    const mole = hole.querySelector('.mole');

    const isBomb = Math.random() < 0.25;
    mole.className = isBomb ? 'mole bomb' : 'mole hamster'; // Ставим нужный класс
    mole.dataset.type = isBomb ? 'bomb' : 'hamster';
    mole.dataset.hit = 'false';

    hole.classList.add('up');

    peepTimeout = setTimeout(() => {
        hole.classList.remove('up');
        if (isPlaying) peep();
    }, time);
}

function startGame() {
    // Защита от повторного запуска, если игра уже идет
    if (isPlaying) return;

    isPlaying = true;
    startBtn.disabled = true; // Блокируем кнопку старта
    startBtn.textContent = 'Игра идет...';

    score = 0;
    scoreBoard.textContent = score;
    let timeLeft = 30;
    timeBoard.textContent = timeLeft;

    // Прячем всех хомяков перед началом
    holes.forEach(hole => hole.classList.remove('up'));

    peep();

    countdown = setInterval(() => {
        timeLeft--;
        timeBoard.textContent = timeLeft;

        if (timeLeft <= 0) endGame();
    }, 1000);
}

function endGame() {
    isPlaying = false;
    clearInterval(countdown);
    clearTimeout(peepTimeout); // Отменяем запланированный вылет хомяка

    // Прячем всех оставшихся на экране персонажей
    holes.forEach(hole => hole.classList.remove('up'));

    // Небольшая задержка перед alert, чтобы интерфейс успел обновиться
    setTimeout(() => {
        alert('Игра окончена! Ваш итоговый счет: ' + score);
                
        // Обнуляем счетчик и возвращаем кнопку в исходное состояние
        score = 0;
        scoreBoard.textContent = 0;
        timeBoard.textContent = 30;
        startBtn.disabled = false;
        startBtn.textContent = 'Начать игру';
    }, 200);
}

holes.forEach(hole => {
    const mole = hole.querySelector('.mole');
            
    mole.addEventListener('mousedown', () => {
        // Игнорируем клики, если игра не запущена
        if (!isPlaying || !hole.classList.contains('up') || mole.dataset.hit == 'true') return;
                
        mole.dataset.hit = 'true';

        if (mole.dataset.type === 'bomb') {
            score = Math.max(0, score - 5);
            mole.className = 'mole boom';
        } else {
            score++;
            mole.className = 'mole hamster-hit';
        }

        scoreBoard.textContent = score;
        setTimeout(() => hole.classList.remove('up'), 150);
    });
});