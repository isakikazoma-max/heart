
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function neonLine(x1, y1, x2, y2, color) {
  ctx.strokeStyle = color;
  ctx.shadowBlur = 60; // softer glow
  ctx.shadowColor = color;
  ctx.lineWidth = 2; // thinner, softer line
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
}



function heartPoint(t, cx, cy, size) {
  // Parametric heart curve
  const x = size * 16 * Math.pow(Math.sin(t), 3);
  const y = -size * (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
  return [cx + x, cy + y];
}

let time = 0;

function lerp(a, b, t) {
  return a + (b - a) * t;
}


const points = 32; // More points for a diamond effect
const colors = ['#ff007f', '#00f7ff'];

function neonDiamondLine(x1, y1, x2, y2, color) {
  ctx.save();
  ctx.strokeStyle = color;
  ctx.shadowBlur = 18;
  ctx.shadowColor = color;
  ctx.globalAlpha = 0.7;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.restore();
}



function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2 + 20;
  const size = 2; // small heart
  const heartRadius = 12 * size;
  const outlinePoints = 40;

  // Calculate evenly spaced points on the heart outline
  let heartPts = [];
  for (let i = 0; i < outlinePoints; i++) {
    const t = (Math.PI * 2 * i) / outlinePoints + time * 0.15;
    heartPts.push(heartPoint(t, centerX, centerY, heartRadius));
  }

  // Draw lines between all pairs of points, but only if they are not too close (to avoid overdraw)
  for (let i = 0; i < outlinePoints; i++) {
    for (let j = i + 2; j < outlinePoints; j++) { // skip neighbors for clarity
      // Optionally, only draw some lines for performance
      if ((j - i) % 2 === 0) {
        // Alternate exactly: even = pink, odd = blue
        const color = ((i + j) % 2 === 0) ? '#ff007f' : '#00f7ff';
        const [x1, y1] = heartPts[i];
        const [x2, y2] = heartPts[j];
        neonDiamondLine(x1, y1, x2, y2, color);
      }
    }
  }

  // Optionally, draw the outline for clarity
  for (let i = 0; i < outlinePoints; i++) {
    const [x1, y1] = heartPts[i];
    const [x2, y2] = heartPts[(i + 1) % outlinePoints];
    neonDiamondLine(x1, y1, x2, y2, '#ffffff');
  }

  time += 0.008;
  requestAnimationFrame(draw);
}

draw();
