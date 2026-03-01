(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const gridSize = 20;
  const tileCount = canvas.width / gridSize;
  let snake = [{ x: 10, y: 10 }];
  let velocityX = 1;
  let velocityY = 0;
  let food = { x: 0, y: 0 };
  let score = 0;
  let gameOver = false;

  function placeFood() {
    while (true) {
      food.x = Math.floor(Math.random() * tileCount);
      food.y = Math.floor(Math.random() * tileCount);
      let collision = snake.some(segment => segment.x === food.x && segment.y === food.y);
      if (!collision) break;
    }
  }

  document.addEventListener('keydown', event => {
    if (gameOver) return;
    if (event.key === 'ArrowLeft' && velocityX !== 1) {
      velocityX = -1; velocityY = 0;
    } else if (event.key === 'ArrowRight' && velocityX !== -1) {
      velocityX = 1; velocityY = 0;
    } else if (event.key === 'ArrowUp' && velocityY !== 1) {
      velocityX = 0; velocityY = -1;
    } else if (event.key === 'ArrowDown' && velocityY !== -1) {
      velocityX = 0; velocityY = 1;
    }
  });

  function gameLoop() {
    if (gameOver) {
      ctx.fillStyle = '#e74c3c';
      ctx.font = '40px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Fim de Jogo!', canvas.width / 2, canvas.height / 2);
      ctx.font = '20px Arial';
      ctx.fillText('Atualize a página para jogar novamente', canvas.width / 2, canvas.height / 2 + 30);
      return;
    }

    let headX = snake[0].x + velocityX;
    let headY = snake[0].y + velocityY;

    if (headX < 0 || headX >= tileCount || headY < 0 || headY >= tileCount ||
        snake.some(segment => segment.x === headX && segment.y === headY)) {
      gameOver = true;
      gameLoop();
      return;
    }

    snake.unshift({ x: headX, y: headY });

    if (headX === food.x && headY === food.y) {
      score++;
      document.getElementById('score').textContent = 'Pontuação: ' + score;
      placeFood();
    } else {
      snake.pop();
    }

    ctx.fillStyle = '#111';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    snake.forEach((segment, index) => {
      ctx.fillStyle = index === 0 ? '#1db954' : '#05a14c';
      ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
      ctx.strokeStyle = '#0b5d34';
      ctx.strokeRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
  }

  placeFood();
  setInterval(gameLoop, 120);
})();
