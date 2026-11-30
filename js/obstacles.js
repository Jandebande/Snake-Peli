class Obstacles {
  constructor(canvas) {
    this.canvas = canvas;
    this.items = [];
    this.spawnTimer = 0;
    this.appleTimer = 0;
  }

  reset() {
    this.items = [];
    this.spawnTimer = 0.8;
    this.appleTimer = 1.5;
  }

  update(dt, speed) {
    this.spawnTimer -= dt;
    this.appleTimer -= dt;
    if (this.spawnTimer <= 0) {
      this.spawnRock();
      this.spawnTimer = Math.max(0.48, 1.15 - speed / 1500) + Math.random() * 0.35;
    }
    if (this.appleTimer <= 0) {
      this.spawnApple();
      this.appleTimer = 1.8 + Math.random() * 1.1;
    }
    for (const item of this.items) item.y += speed * dt;
    this.items = this.items.filter(item => item.y < this.canvas.height + 60);
  }

  randomX(width) {
    return 65 + Math.random() * (this.canvas.width - 130 - width);
  }

  spawnRock() {
    const size = 34 + Math.random() * 12;
    this.items.push({ type: "rock", x: this.randomX(size), y: -55, width: size, height: size });
  }

  spawnApple() {
    this.items.push({ type: "apple", x: this.randomX(28), y: -35, width: 28, height: 30 });
  }

  draw(ctx) {
    for (const item of this.items) {
      if (item.type === "rock") {
        ctx.fillStyle = "#8b9690";
        ctx.beginPath();
        ctx.moveTo(item.x + 4, item.y + item.height);
        ctx.lineTo(item.x, item.y + 12);
        ctx.lineTo(item.x + 13, item.y);
        ctx.lineTo(item.x + item.width - 2, item.y + 7);
        ctx.lineTo(item.x + item.width, item.y + item.height - 7);
        ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#aeb8b1";
        ctx.beginPath(); ctx.arc(item.x + 13, item.y + 12, 5, 0, Math.PI * 2); ctx.fill();
      } else {
        ctx.fillStyle = "#e84848";
        ctx.beginPath(); ctx.arc(item.x + 14, item.y + 17, 12, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#72d66c";
        ctx.fillRect(item.x + 13, item.y + 1, 4, 9);
        ctx.strokeStyle = "#a8e77d"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(item.x + 15, item.y + 4); ctx.quadraticCurveTo(item.x + 24, item.y - 2, item.x + 25, item.y + 5); ctx.stroke();
      }
    }
  }

  checkCollisions(player) {
    const collected = [];
    for (let i = this.items.length - 1; i >= 0; i--) {
      const item = this.items[i];
      const pad = item.type === "apple" ? 5 : 3;
      const hit = player.x + 7 < item.x + item.width - pad &&
        player.x + player.width - 7 > item.x + pad &&
        player.y + 8 < item.y + item.height - pad &&
        player.y + player.height - 5 > item.y + pad;
      if (hit) {
        if (item.type === "rock") return { dead: true, points: 0 };
        collected.push(item.type);
        this.items.splice(i, 1);
      }
    }
    return { dead: false, points: collected.filter(x => x === "apple").length * 10 };
  }
}
