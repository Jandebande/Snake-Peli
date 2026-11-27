class player {
    constructor(canvas) {
        this.canvas = canvas;

        this.x = canvas.width / 2;
        this.y = canvas.height - 120;

        this.width = 30;
        this.height = 30;

        this.speed = 300;
    }
    
    update(deltaTime) {
        if (keys.ArrowLeft) {
            this.x -= this.speed * deltaTime;
        }

        if (keys.ArrowRight) {
            this.x += this.speed * deltaTime;
        }

        this.x = Math.max(
            0,
            Math.min(this.canvas.width - this.width, this.x)
        );
    }

    draw(ctx) {
        ctx.fillStyle = "#35d04f";

        ctx.fillReact(
            this.x,
            this.y,
            this.width,
            this.height
        );
    }
}