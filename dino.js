class Dino {
    constructor(game) {
        this.game = game;
        this.width = 50;
        this.height = 50;
        this.x = 50;
        this.y = this.game.height - this.height - 20; // 20 is ground buffer

        this.vy = 0;
        this.weight = 1;
        this.jumpPower = -15;
        this.groundY = this.game.height - this.height - 20;

        this.isDucking = false;
        this.originalHeight = 50;
        this.duckHeight = 25;
    }

    update() {
        // Jump Physics
        if (this.y < this.groundY || this.vy < 0) {
            this.y += this.vy;
            this.vy += this.weight;
        } else {
            this.y = this.groundY;
            this.vy = 0;
        }

        // Ensure we don't fall through ground
        if (this.y > this.groundY) this.y = this.groundY;
    }

    draw(ctx) {
        ctx.fillStyle = '#2c3e50';

        // Draw Dino Shape (Pixel-art style approximation with rects)
        const x = this.x;
        const y = this.y;

        if (!this.isDucking) {
            // Head
            ctx.fillRect(x + 20, y, 30, 20);
            // Neck
            ctx.fillRect(x + 20, y + 20, 10, 10);
            // Body
            ctx.fillRect(x, y + 30, 40, 20);
            // Legs (animated)
            if (Math.floor(Date.now() / 100) % 2 === 0) {
                ctx.fillRect(x + 5, y + 50, 10, 10); // Left Leg
                ctx.fillRect(x + 25, y + 50, 10, 5); // Right Leg up
            } else {
                ctx.fillRect(x + 5, y + 50, 10, 5); // Left Leg up
                ctx.fillRect(x + 25, y + 50, 10, 10); // Right Leg
            }
            // Tail
            ctx.fillRect(x - 10, y + 35, 10, 10);

            // Eye
            ctx.fillStyle = '#fff';
            ctx.fillRect(x + 35, y + 5, 5, 5);
        } else {
            // Ducking Shape
            // Head
            ctx.fillRect(x + 40, y + 10, 30, 15);
            // Body
            ctx.fillRect(x, y + 15, 50, 20);
            // Eye
            ctx.fillStyle = '#fff';
            ctx.fillRect(x + 55, y + 12, 5, 5);
        }
    }

    jump() {
        if (this.y === this.groundY) {
            this.vy = this.jumpPower;
            return true;
        }
        return false;
    }

    duck(state) {
        this.isDucking = state;
        if (this.isDucking) {
            this.height = this.duckHeight;
            // Adjust Y to keep bottom aligned
            this.groundY = this.game.height - this.height - 20;
        } else {
            this.height = this.originalHeight;
            this.groundY = this.game.height - this.height - 20;
            this.y = this.groundY; // Snap back up
        }
    }

    reset() {
        this.y = this.groundY;
        this.vy = 0;
        this.duck(false);
    }
}
