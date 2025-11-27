
class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;

        this.speed = 5;
        this.score = 0;
        this.gameOver = false;
        this.isPlaying = false;

        this.dino = new Dino(this);
        this.obstacleManager = new ObstacleManager(this);
        this.background = new Background(this);
        this.audio = new AudioController();

        this.ui = {
            score: document.getElementById('score'),
            startScreen: document.getElementById('start-screen'),
            gameOverScreen: document.getElementById('game-over-screen'),
            finalScore: document.getElementById('final-score')
        };

        this.inputHandler();

        // Initial draw
        this.draw();
    }

    start() {
        if (this.isPlaying) return;
        this.isPlaying = true;
        this.gameOver = false;
        this.score = 0;
        this.speed = 5;
        this.obstacleManager.reset();
        this.dino.reset();

        this.ui.startScreen.classList.remove('active');
        this.ui.startScreen.classList.add('hidden');
        this.ui.gameOverScreen.classList.add('hidden');

        this.lastTime = 0;
        requestAnimationFrame(this.animate.bind(this));
    }

    restart() {
        this.start();
    }

    inputHandler() {
        window.addEventListener('keydown', (e) => {
            // Prevent default scrolling for game keys
            if (['Space', 'ArrowUp', 'ArrowDown'].includes(e.code)) {
                e.preventDefault();
            }

            if (!this.isPlaying && !this.gameOver) {
                if (e.code === 'Space' || e.code === 'ArrowUp') {
                    this.start();
                    return; // Return to prevent immediate jump
                }
            }

            if (this.isPlaying) {
                if (e.code === 'Space' || e.code === 'ArrowUp') {
                    if (this.dino.jump()) {
                        this.audio.playJump();
                    }
                } else if (e.code === 'ArrowDown') {
                    this.dino.duck(true);
                }
            }

            // Restart on Game Over
            if (this.gameOver && (e.code === 'Space' || e.code === 'ArrowUp')) {
                this.restart();
            }
        });

        window.addEventListener('keyup', (e) => {
            if (this.isPlaying) {
                if (e.code === 'ArrowDown') {
                    this.dino.duck(false);
                }
            }
        });
    }

    update(deltaTime) {
        if (!this.isPlaying || this.gameOver) return;

        this.speed += 0.001; // Slowly increase speed
        this.score += 0.1;

        // Score Milestone Sound
        if (Math.floor(this.score) > 0 && Math.floor(this.score) % 100 === 0 && Math.floor(this.score - 0.1) < Math.floor(this.score)) {
            this.audio.playScore();
        }

        this.ui.score.innerText = Math.floor(this.score);

        this.background.update();
        this.dino.update();
        this.obstacleManager.update();

        this.checkCollisions();
    }

    draw() {
        this.ctx.clearRect(0, 0, this.width, this.height);

        this.background.draw(this.ctx);
        this.dino.draw(this.ctx);
        this.obstacleManager.draw(this.ctx);
    }

    animate(timeStamp) {
        if (!this.isPlaying) return;

        const deltaTime = timeStamp - this.lastTime;
        this.lastTime = timeStamp;

        this.update(deltaTime);
        this.draw();

        if (!this.gameOver) {
            requestAnimationFrame(this.animate.bind(this));
        }
    }

    checkCollisions() {
        const obstacles = this.obstacleManager.obstacles;
        for (const obs of obstacles) {
            if (
                this.dino.x < obs.x + obs.width &&
                this.dino.x + this.dino.width > obs.x &&
                this.dino.y < obs.y + obs.height &&
                this.dino.y + this.dino.height > obs.y
            ) {
                this.endGame();
            }
        }
    }

    endGame() {
        this.gameOver = true;
        this.isPlaying = false;
        this.audio.playGameOver();
        this.ui.finalScore.innerText = Math.floor(this.score);
        this.ui.gameOverScreen.classList.remove('hidden');
        this.ui.gameOverScreen.classList.add('active');
    }
}
