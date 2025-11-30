let cvs = document.querySelector('#clicker');
let ctx = cvs.getContext('2d');

let bg = new Image();
bg.src = 'images/fon.jpg';

let enemy1 = new Image(); 
enemy1.src = 'images/enemy.png';

let enemy2 = new Image(); 
enemy2.src = 'images/enemy_2.png';

let enemy3 = new Image(); 
enemy3.src = 'images/enemy_3.png';

let winbg = new Image(); 
winbg.src = 'images/win.png';

let butImg = new Image(); 
butImg.src = 'images/bonus.png';

let gameRunning = false;

let showStartButton = true;


const enemies = [
  { img: enemy1, maxHp: 50 },
  { img: enemy2, maxHp: 100 },
  { img: enemy3, maxHp: 150 }
];

let enemyIndex = 0;
let health = enemies[enemyIndex].maxHp;

function drawStartScreen(){
  ctx.clearRect(0,0,cvs.width,cvs.height);
  ctx.drawImage(bg, 0, 0);
  ctx.drawImage(butImg, 200, 250);
  ctx.fillStyle = '#000';
  ctx.font = '28px Pixelify Sans';
  ctx.fillText("Play", 270, 300);
}

function drawGame(){
  ctx.clearRect(0,0,cvs.width,cvs.height);
  if (enemyIndex >= enemies.length) {
    ctx.drawImage(winbg, 0, 0, cvs.width, cvs.height);
    ctx.fillStyle = '#fff';
    ctx.font = '28px Gravitas On';
    ctx.fillText("Вы прошли игру!", 100, 100);
    gameRunning = false;
    return;
  }

  ctx.drawImage(bg, 0, 0, cvs.width, cvs.height);
  const curEnemy = enemies[enemyIndex];
  ctx.drawImage(curEnemy.img, 320, 150);
  ctx.fillStyle = '#fff';
  ctx.font = '28px Gravitas On';
  ctx.fillText(health, 370, 150);

  if (gameRunning) {
    requestAnimationFrame(drawGame);
  }
}

window.addEventListener("click", function() {
  if (!gameRunning) {
    gameRunning = true;
    showStartButton = false;
    drawGame();
    return;
  }
  health -= 10;

  if (health <= 0) {
    enemyIndex += 1;
    if (enemyIndex < enemies.length) {
      health = enemies[enemyIndex].maxHp;
    } else {
      drawGame();
      return;
    }
  }
  drawGame();
});
