// Инициализация Canvas
let gameCanvas = document.getElementById('gameCanvas')
console.log(gameCanvas)
let ctx = gameCanvas.getContext('2d')

// Инициализация изображений

let head = new Image()
head.src = 'image/head.png'
let apple = new Image()
apple.src = 'image/apple.png'
let body = new Image()
body.src = 'image/body.png'
let head_up = new Image()
head_up.src = 'image/head-up.png'
let head_down = new Image()
head_down.src = 'image/head-down.png'
let head_left = new Image()
head_left.src = 'image/head-left.png'

// Инициализация звуков
let applesound = new Audio('sounds/apple.mp3')
applesound.volume = 0.5
let loosesound = new Audio('sounds/loose.mp3')
loosesound.volume = 0.5
let victorysound = new Audio('sounds/victory.mp3')
victorysound.volume = 0.5
let gamesound = new Audio('sounds/game.mp3')
gamesound.volume = 0.3
gamesound.loop = true

// Инициализация остальных переменных
let x
let dx = 20
let dy = 0
let score = document.querySelector('#score')
let count = 3
let img = head;
let GameOver = false
const loss = document.getElementById('loss')
const game = document.querySelector('.game')
const finalScore = document.getElementById('finalScore')
const retry = document.getElementById('retry')
score.textContent = count

// Функция, которая создает нам шахматнообразную область, по которой будет лазить змейка
function formationChess() {
    let rows = 20;
    let cols = 20;
    ctx.strokeStyle = 'white'
    ctx.lineWidth = 1
    ctx.fillStyle = "#0B1736"
    for (let i = 0; i < 400; i += rows) {
         for (let j = 1; j < 400; j += cols) {
             ctx.strokeRect(i, j, 20, 20) 
            }
    }
    for (let j = 0; j < 400; j += cols) {
        for(let i = 0; i < 400; i += cols) {
            if (j % 40 === 0) {
                if(i % 40 === 0) {
                    ctx.fillStyle = "#eb5284"
                    ctx.fillRect(j, i, 20, 20)
                }
                else {
                    ctx.fillStyle = "#FFA0C0"
                    ctx.fillRect(j, i, 20, 20)
                }
            }
            else {
                if (i % 40 === 0) {
                    ctx.fillStyle = "#FFA0C0"
                    ctx.fillRect(j, i, 20, 20)
                }
                else {
                    ctx.fillStyle = "#eb5284"
                    ctx.fillRect(j, i, 20, 20)
                }
            }
        }
    }
}
formationChess()

// Функция для создания змейки, генерация и проверка координаты нахождения яблока, отрисовка яблока
window.onload = function() {
    drawSnake()
    generateApplePosition()
    drawApple()
}
 let snake = new Array({x: 200, y: 200, image: head}, {x: 180, y: 200, image: body}, {x:160, y: 200, image: body}) // массив, хранящий в себе координаты
function drawSnake() {
    for (let i = 0; i < snake.length; i++) {

        ctx.drawImage(snake[i].image, snake[i].x, snake[i].y, 20, 20)
    }
}
drawSnake()

// Функция движения змеи
function moveSnake() {
    gamesound.play()
    let newX = snake[0].x + dx
    let newY = snake[0].y + dy
    console.log(newX, newY)
    // Сохраняем последний допустимый кадр при столкновении.
    if (newX >= 400 || newX < 0 || newY >= 400 || newY < 0) {
        return gameOver()
    }
    for (let i = 1; i < snake.length - 1; i++) {
            if (snake[i].x == newX && snake[i].y === newY) {
                return gameOver()
        }
    }
    snake.unshift({x: newX, y: newY, image: img})
    snake[1].image = body
    if (snake[0].x == applePosition.x && snake[0].y === applePosition.y) {
        count++
        score.textContent = count
        if (snake.length === 400) {
            return gameOver(true)
        }
        applesound.play()
        return generateApplePosition()
    }
    else {
        snake.pop()
    }
}
    // Автоматическое движение змейки
    function gameLoop() {
        moveSnake()
        groupFunctions()
    }
    let time = setInterval(gameLoop, 150)

function resetGame() {
    img = head
    gamesound.play()
    time = setInterval(gameLoop, 150)
    victorysound.pause()
    victorysound.currentTime = 0
    loss.hidden = true
    game.classList.remove('finished')
    GameOver = false
    document.addEventListener('keydown', controlSnake)
    dx = 20
    dy = 0
    snake = [{x: 200, y: 200, image: head}, {x: 180, y: 200, image: body}, {x:160, y: 200, image: body}]
    count = 3
    score.textContent = count
    generateApplePosition()
    groupFunctions()
}
// Обработчик события, позволяющий после нажатия кнопки перемещать змею, также присутствуют ограничения на поворот в 180 градусов
document.addEventListener('keydown', controlSnake)
function controlSnake(e) {
    if (e.key === 'ArrowRight') { // Запрет на разворот влево
        if (dx === - 20) {
            return gameOver()
        }
        moveSnake(dx = 20, dy = 0, img = head)
        groupFunctions()
    }
    if (e.key === 'ArrowUp') {
        if (dy === 20) { // Запрет на разворот вертикально вниз
           return gameOver()
    }
        moveSnake(dy = -20, dx = 0, img = head_up)
        groupFunctions()
    }
    if (e.key === 'ArrowLeft') {
        if (dx === 20) { // Запрет на разворот вправо
        return gameOver()
    }
        moveSnake(dx = -20, dy = 0, img = head_left)
        groupFunctions()
    }

    if (e.key === 'ArrowDown') {
        if (dy === -20) { // Запрет на разворот вертикально вверх
        return gameOver()
    }
        moveSnake(dy = 20, dx = 0, img = head_down)
        groupFunctions()
    }
}

// Инициализация яблока
let applePosition = new Object({x: 100, y: 100, image: apple})

// Функция рисующая яблоко
function drawApple() {
    if (snake.length === 400) return
    ctx.drawImage(applePosition.image, applePosition.x, applePosition.y, 20, 20)
}
// Функция объединяющая в себе 3 функции
function groupFunctions() {
    formationChess()
    drawSnake()
    drawApple()
}
// Генерация координат яблока
function generateApplePosition() {
    applePosition.x = (Math.floor(Math.random() * 20)) * 20
    applePosition.y = (Math.floor(Math.random() * 20)) * 20
    console.log(applePosition.x, applePosition.y)
    for (let i = 0; i < snake.length; i++) {
        if(snake[i].x === applePosition.x && snake[i].y === applePosition.y) {
            return generateApplePosition()
        }
    }
}
// Функция, завершающая игровую сессию
function gameOver(won = false) {
    GameOver = true
    document.removeEventListener('keydown', controlSnake)
    clearInterval(time)
    gamesound.pause()
    const title = document.getElementById('lossTitle')

    if (won) {
        loss.classList.add('victory')
        title.textContent = 'Вы победили!'
        victorysound.play()

    } else {
        loss.classList.remove('victory')
        title.textContent = 'Игра окончена'
        loosesound.currentTime = 0
        loosesound.play()
    }

    finalScore.textContent = count
    game.classList.add('finished')
    loss.hidden = false
    retry.focus()
}
