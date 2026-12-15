let gameCanvas = document.getElementById('gameCanvas')
console.log(gameCanvas)
let ctx = gameCanvas.getContext('2d')
function divide() {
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
    

}
divide()