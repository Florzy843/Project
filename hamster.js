'use strict';
const holes = document.querySelectorAll('.hole');
const scoreBoard = document.getElementById('score');
const timeBoard = document.getElementById('time');
const startBtn = document.getElementById('startBtn');
        
let lastHole;
let isPlaying = false; // Флаг, идет ли сейчас игра
let score = 0;
let countdown;
let peepTimeout; // Ссылка на таймер появления хомяка
const fireSound = new Audio('sfx/fire.mp3');
const hitSound = new Audio('sfx/hit.mp3');
const boomSound = new Audio('sfx/boom.mp3');
const bgMusic = new Audio();
const tracks = [
    'music/music.mp3',
    'music/music2.mp3',
    'music/music3.mp3'
];
hitSound.volume = 0.6;
fireSound.volume = 0.25;

function randomTime(min, max) { return Math.round(Math.random() * (max - min) + min); }

function randomHole(holes) {
    const idx = Math.floor(Math.random() * holes.length);
    const hole = holes[idx];
    if (hole === lastHole) return randomHole(holes);
    lastHole = hole;
    return hole;
}

// Функция выбора случайного трека
function playRandomMusic() {
    const randomIndex = Math.floor(Math.random() * tracks.length);
    
    bgMusic.src = tracks[randomIndex];
    bgMusic.currentTime = 0.5;
    bgMusic.play();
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

    playRandomMusic();

    isPlaying = true;
    startBtn.disabled = true; // Блокируем кнопку старта
    startBtn.textContent = 'Игра идет...';

    score = 0;
    scoreBoard.textContent = score;
    let timeLeft = 60;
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
        timeBoard.textContent = 60;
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
            boomSound.currentTime = 0.3;
            boomSound.play();
            
            score = Math.max(0, score - 5);
            mole.className = 'mole boom';
        } else {
            hitSound.currentTime = 0.2;
            hitSound.play();

            score++;
            mole.className = 'mole hamster-hit';
        }

        scoreBoard.textContent = score;
        setTimeout(() => hole.classList.remove('up'), 150);
    });
});

// --- КАРТИНКА КУРСОРА И ВСПЫШКА ---
const grid = document.querySelector('.grid');

// 1. Создаем картинку курсора (xxx.png)
const cursor = document.createElement('img');
cursor.src = 'img/xxx.png';
cursor.style.position = 'fixed';
cursor.style.width = '50px';
cursor.style.pointerEvents = 'none'; // Чтобы не мешала кликать
cursor.style.display = 'none';
document.body.appendChild(cursor);

// 2. Создаем картинку вспышки (images.png)
const flash = document.createElement('img');
flash.src = 'img/images.png';
flash.style.position = 'fixed';
flash.style.width = '50px';
flash.style.pointerEvents = 'none';
flash.style.display = 'none';
document.body.appendChild(flash);

// Двигаем курсор за мышкой (минус 25 — чтобы мышка была в центре картинки 50px)
grid.addEventListener('mousemove', function(event) {
    cursor.style.display = 'block';
    cursor.style.left = (event.clientX - 40) + 'px';
    cursor.style.top = (event.clientY - 10) + 'px';
});

// Прячем курсор, если мышка ушла с поля
grid.addEventListener('mouseleave', function() {
    cursor.style.display = 'none';
});

// Показываем вспышку при клике на 150 мс
grid.addEventListener('mousedown', function(event) {
    fireSound.currentTime = 0.1;
    fireSound.play();

    flash.style.display = 'block';
    flash.style.left = (event.clientX - 25) + 'px';
    flash.style.top = (event.clientY - 25) + 'px';

    setTimeout(function() {
        flash.style.display = 'none';
    }, 150);
});