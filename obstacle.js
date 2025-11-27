class ObstacleManager {
    constructor(game) {
        this.game = game;
        this.obstacles = [];
        this.timer = 0;
        this.interval = 1500; // Initial spawn interval
        this.minInterval = 600;
        this.randomInterval = 0;
    }

    update() {
        // Spawn Obstacles
        if (this.timer > this.interval + this.randomInterval) {
            this.addObstacle();
            this.timer = 0;
            // Decrease interval as speed increases, but cap it
            this.interval = Math.max(this.minInterval, 1500 - this.game.speed * 50);
            this.randomInterval = Math.random() * 1000;
        } else {
            this.timer += 16; // Approx 60fps
        }

        // Move Obstacles
        this.obstacles.forEach(obs => {
            obs.x -= this.game.speed;
        });

        // Remove off-screen obstacles
        this.obstacles = this.obstacles.filter(obs => obs.x + obs.width > 0);
    }

    draw(ctx) {
        ctx.fillStyle = '#e74c3c'; // Obstacle Color (Reddish)
        this.obstacles.forEach(obs => {
            ctx.fillRect(obs.x, obs.y, obs.width, obs.height);
        });
    }

    addObstacle() {
        const type = Math.random() < 0.5 ? 'cactus' : 'tall_cactus';
        let width, height, y;

        if (type === 'cactus') {
            width = 30;
            height = 50;
            y = this.game.height - height - 20;
        } else {
            width = 25;
            height = 70;
            y = this.game.height - height - 20;
        }

        this.obstacles.push({
            x: this.game.width,
            y: y,
            width: width,
            height: height,
            type: type
        });
    }

    reset() {
        this.obstacles = [];
        this.timer = 0;
    }
}
