class Player {
  constructor(canvas) {
    this.canvas = canvas;
    this.width = 42;
    this.height = 48;
    this.x = canvas.width / 2 - this.width / 2;
    this.y = canvas.height - 115;
    this.speed = 390;
    this.direction = 0;
  }

  update(dt) {
    this.x += this.direction * this.speed * dt;
    this.x = Math.max(12, Math.min(this.canvas.width - this.width - 12, this.x));
  }

  draw(ctx) {
    // Käärmeen häntä
    ctx.fillStyle = "#2c9c4a";
    ctx.beginPath();
    ctx.roundRect(this.x + 8, this.y + 22, 27, 35, 12);
    ctx.fill();
    // Pää
    ctx.fillStyle = "#55df70";
    ctx.beginPath();
    ctx.roundRect(this.x, this.y, this.width, this.height, 15);
    ctx.fill();
    // Silmät
    ctx.fillStyle = "#102417";
    ctx.beginPath();
    ctx.arc(this.x + 12, this.y + 15, 3.5, 0, Math.PI * 2);
    ctx.arc(this.x + 30, this.y + 15, 3.5, 0, Math.PI * 2);
    ctx.fill();
    // Kielipieni
    ctx.strokeStyle = "#ff6b75";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(this.x + 21, this.y + 2);
    ctx.lineTo(this.x + 21, this.y - 7);
    ctx.stroke();
  }
}
