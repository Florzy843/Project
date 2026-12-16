// Объявление переменных
let gameCanvas = document.getElementById('gameCanvas')
console.log(gameCanvas)
let ctx = gameCanvas.getContext('2d')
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
let x;

let dx, dy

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

// Функция для создания змейки
window.onload = function() {
    drawSnake()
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
    let newX = snake[0].x + dx
    let newY = snake[0].y + dy
    console.log(newX, newY)
    snake.unshift({x: newX, y: newY, image: head})
    snake[1].image = body
    snake.pop()
}
function resetGame() {
    snake = [{x: 200, y: 200, image: head}, {x: 180, y: 200, image: body}, {x:160, y: 200, image: body}]
    formationChess()
    drawSnake()
}
// Функция отвечающая, за смену головы змеи, относительно стороны ее движения
function ChangeView() {
    snake[0].image = x
// Обработчик события, позволяющий после нажатия кнопки перемещать змею, также присутствуют ограничения на поворот в 180 градусов
}
document.addEventListener('keydown', function(e) {
    if (e.key === 'ArrowRight') { // Запрет на разворот влево
        if (dx === - 20) {
            alert('Вы проиграли!')
            return resetGame()
        }
        moveSnake(dx = 20, dy = 0)
        formationChess()
        drawSnake()
    }
    if (e.key === 'ArrowUp') {
        if (dy === 20) { // Запрет на разворот вертикально вниз
        alert('Вы проиграли!')
        return resetGame()
    }
        moveSnake(dy = -20, dx = 0, snake[0].image = head_up)
        ChangeView(x = head_up)
        formationChess()
        drawSnake()
    }
    if (e.key === 'ArrowLeft') {
        if (dx === 20) { // Запрет на разворот вправо
        alert('Вы проиграли')
        return resetGame()
    }
        moveSnake(dx = -20, dy = 0)
        ChangeView(x = head_left)
        formationChess()
        drawSnake()
    }

    if (e.key === 'ArrowDown') {
        if (dy === -20) { // Запрет на разворот вертикально вверх
        alert('Вы проиграли')
        return resetGame()
    }
        moveSnake(dy = 20, dx = 0, snake[0].image = head_down)
        ChangeView(x = head_down)
        formationChess()
        drawSnake()
    }
})
// День 2 разработка яблока