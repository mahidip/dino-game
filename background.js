class Background {
    constructor(game) {
        this.game = game;
        this.width = this.game.width;
        this.height = this.game.height;
        this.groundY = this.game.height - 20;

        this.groundX = 0;

        this.clouds = [];
        this.cloudTimer = 0;
    }

    update() {
        this.groundX -= this.game.speed;
        if (this.groundX <= -this.width) {
            this.groundX = 0;
        }

        // Manage Clouds
        this.cloudTimer++;
        if (this.cloudTimer > 200 + Math.random() * 200) {
            this.addCloud();
            this.cloudTimer = 0;
        }

        this.clouds.forEach(cloud => {
            cloud.x -= this.game.speed * 0.5; // Parallax effect
        });

        this.clouds = this.clouds.filter(cloud => cloud.x + cloud.width > 0);
    }

    addCloud() {
        this.clouds.push({
            x: this.width,
            y: Math.random() * (this.height / 2),
            width: 60,
            height: 30
        });
    }

    draw(ctx) {
        // Draw Clouds
        ctx.fillStyle = '#ecf0f1';
        this.clouds.forEach(cloud => {
            ctx.beginPath();
            ctx.arc(cloud.x + 20, cloud.y + 20, 20, 0, Math.PI * 2);
            ctx.arc(cloud.x + 40, cloud.y + 20, 25, 0, Math.PI * 2);
            ctx.arc(cloud.x + 60, cloud.y + 20, 20, 0, Math.PI * 2);
            ctx.fill();
        });

        // Draw Ground Line
        ctx.strokeStyle = '#2c3e50';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.groundX, this.groundY);
        ctx.lineTo(this.groundX + this.width, this.groundY);
        ctx.moveTo(this.groundX + this.width, this.groundY);
        ctx.lineTo(this.groundX + this.width * 2, this.groundY);
        ctx.stroke();

        // Draw some "ground details" (dots)
        ctx.fillStyle = '#95a5a6';
        for (let i = 0; i < 20; i++) {
            let x = (this.groundX + i * 100) % (this.width * 2);
            if (x < 0) x += this.width * 2; // Wrap around correctly

            if (x < this.width) {
                ctx.fillRect(x, this.groundY + 5, 4, 2);
            }
        }
    }
}
