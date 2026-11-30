class World {
  constructor(canvas) {
    this.canvas = canvas;
    this.offset = 0;
    this.decorations = [];
    for (let i = 0; i < 24; i++) {
      this.decorations.push({ x: Math.random() * canvas.width, y: Math.random() * canvas.height, r: 2 + Math.random() * 5 });
    }
  }

  update(dt, speed) {
    this.offset = (this.offset + speed * dt) % 70;
    for (const item of this.decorations) {
      item.y += speed * dt * 0.55;
      if (item.y > this.canvas.height + 8) {
        item.y = -8;
        item.x = Math.random() * this.canvas.width;
      }
    }
  }

  draw(ctx) {
    const w = this.canvas.width, h = this.canvas.height;
    ctx.fillStyle = "#1b3024";
    ctx.fillRect(0, 0, w, h);
    // Metsän reunat
    ctx.fillStyle = "#14271c";
    ctx.fillRect(0, 0, 48, h);
    ctx.fillRect(w - 48, 0, 48, h);
    // Polku
    ctx.fillStyle = "#294333";
    ctx.fillRect(48, 0, w - 96, h);
    // Liikkuvat viivat näyttävät kentän etenemisen
    ctx.strokeStyle = "#45654d";
    ctx.lineWidth = 2;
    ctx.setLineDash([22, 25]);
    ctx.lineDashOffset = -this.offset;
    ctx.beginPath();
    ctx.moveTo(75, 0); ctx.lineTo(75, h);
    ctx.moveTo(w - 75, 0); ctx.lineTo(w - 75, h);
    ctx.stroke();
    ctx.setLineDash([]);
    for (const item of this.decorations) {
      ctx.fillStyle = "#527b4e";
      ctx.globalAlpha = 0.65;
      ctx.beginPath(); ctx.arc(item.x, item.y, item.r, 0, Math.PI * 2); ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
}
