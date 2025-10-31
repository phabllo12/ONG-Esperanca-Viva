// Seleciona o canvas
const canvas = document.getElementById('fundo-bolas');
const ctx = canvas.getContext('2d');

// Ajusta o canvas para a tela
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Classe da bola flutuante
class Bola {
  constructor() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.radius = Math.random() * 20 + 10; // tamanho da bola
    this.speedX = (Math.random() - 0.5) * 0.5; // velocidade horizontal
    this.speedY = (Math.random() - 0.5) * 0.5; // velocidade vertical
    this.alpha = Math.random() * 0.5 + 0.2; // transparência
  }

  // Desenha a bola
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(142,45,226,${this.alpha})`; // roxo neon semi-transparente
    ctx.fill();
  }

  // Atualiza posição da bola
  update() {
    this.x += this.speedX;
    this.y += this.speedY;

    // Faz as bolas reaparecerem do outro lado
    if (this.x < -this.radius) this.x = canvas.width + this.radius;
    if (this.x > canvas.width + this.radius) this.x = -this.radius;
    if (this.y < -this.radius) this.y = canvas.height + this.radius;
    if (this.y > canvas.height + this.radius) this.y = -this.radius;

    this.draw();
  }
}

// Cria várias bolas
const bolas = [];
for (let i = 0; i < 50; i++) {
  bolas.push(new Bola());
}

// Animação contínua
function animar() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  bolas.forEach(bola => bola.update());
  requestAnimationFrame(animar);
}
animar();

// Ajusta canvas ao redimensionar a janela
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
