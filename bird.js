let cvs = document.querySelector("#flappybird");
let ctx = cvs.getContext("2d");

 
let bird = new Image();
bird.src = "images/bird2_up.png";

let bg = new Image();
bg.src = "images/bg.png";

let fg = new Image();
fg.src = "images/fg.png";

let pipeUp = new Image();
pipeUp.src = "images/pipeUp.png";

let pipeBottom = new Image();
pipeBottom.src = "images/pipeBottom.png";

let but = new Image();
but.src = "images/but.jpg";

let xPos = 50;
let yPos = 250;
let change = 5;
let grav = 0.2;
let gap = 130;
let score = 0;

let pipes = [
    { x: cvs.width, y: -100 }
];

let gameRunning = false;


function startScreen() {
    ctx.drawImage(bg, 0, 0);
    ctx.drawImage(bird, xPos, yPos);
    ctx.drawImage(fg, 0, cvs.height - fg.height);

    ctx.drawImage(but, 45, 350);

    ctx.fillStyle = "black";
    ctx.font = "28px Arial";
    ctx.fillText("Score: 0", cvs.width / 2 - 30, cvs.height - 40);

    if (!gameRunning) requestAnimationFrame(startScreen);
}

function draw() {
    if (!gameRunning) return;

    ctx.drawImage(bg, 0, 0);

    yPos -= change;
    change -= grav;

    bird.src = change > 0 ? "images/bird2_up.png" : "images/bird2_down.png";
    ctx.drawImage(bird, xPos, yPos);

    for (let i = 0; i < pipes.length; i++) {
        let p = pipes[i];

        ctx.drawImage(pipeUp, p.x, p.y);
        ctx.drawImage(pipeBottom, p.x, p.y + pipeUp.height + gap);

        p.x -= 2;

        if (p.x === 100) {
            pipes.push({
                x: cvs.width,
                y: Math.floor(Math.random() * pipeUp.height) - pipeUp.height
            });
        }

        if (p.x === xPos) score++;

        if (
            xPos + bird.width >= p.x &&
            xPos <= p.x + pipeUp.width &&
            (yPos <= p.y + pipeUp.height ||
             yPos + bird.height >= p.y + pipeUp.height + gap)
        ) {
            gameOver();
            return;
        }
    }

    if (yPos + bird.height >= cvs.height - fg.height) {
        gameOver();
        return;
    }

    ctx.drawImage(fg, 0, cvs.height - fg.height);

    ctx.fillStyle = "black";
    ctx.font = "28px Arial";
    ctx.fillText(score, cvs.width / 2 - 10, cvs.height - 40);

    requestAnimationFrame(draw);
}

function gameOver() {
    gameRunning = false;

    xPos = 50;
    yPos = 250;
    change = 5;
    score = 0;
    pipes = [{ x: cvs.width, y: -100 }];

    startScreen();
}

window.addEventListener("click", () => {
    if (!gameRunning) {
        gameRunning = true;
        but.style.display = "none";
        draw();
    } else {
        change = 5;
    }
});

startScreen();
