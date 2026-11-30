
let drops = [];
let ripples = [];

let palette = [
  "#FF1744", // Neon red
  "#eeff00", // Neon orange
  "#174BFF", // Electric blue
  "#B000FF", // Neon purple
  "#A85A20"  // Copper brown
];

let colourIndex = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(0);

  // DROPLETS
  for (let i = drops.length - 1; i >= 0; i--) {
    let d = drops[i];

    // Gravity
    d.speed += 0.35;
    d.y += d.speed;

    // Coloured glow
    noStroke();
    fillColor(d.col, 35);
    ellipse(d.x, d.y, 38, 48);

    fillColor(d.col, 90);
    ellipse(d.x, d.y, 26, 36);

    // Droplet with white outline
    stroke(255);
    strokeWeight(2);
    fill(d.col);
    ellipse(d.x, d.y, 18, 28);

    // Impact with surface
    if (d.y >= height - 10) {

      // Create vibration circles
      for (let j = 0; j < 8; j++) {
        ripples.push({
          x: d.x,
          y: height - 10,
          radius: 5 + j * 12,
          alpha: 255,
          speed: 1.5 + j * 0.35,
          col: d.col
        });
      }

      drops.splice(i, 1);
    }
  }

  // VIBRATION CIRCLES
  for (let i = ripples.length - 1; i >= 0; i--) {
    let r = ripples[i];

    // Outer coloured glow
    noFill();
    strokeColor(r.col, r.alpha * 0.15);
    strokeWeight(10);
    ellipse(r.x, r.y, r.radius * 2);

    // Inner coloured glow
    strokeColor(r.col, r.alpha * 0.4);
    strokeWeight(9);
    ellipse(r.x, r.y, r.radius * 2);

    // White outline
    stroke(255, r.alpha);
    strokeWeight(3);
    ellipse(r.x, r.y, r.radius * 2);

    // Expansion
    r.radius += r.speed;

    // Fade
    r.alpha -= 5;

    if (r.alpha <= 0) {
      ripples.splice(i, 1);
    }
  }
}

// Fill with colour and transparency
function fillColor(hex, alpha) {
  let c = color(hex);
  c.setAlpha(alpha);
  fill(c);
}

// Stroke with colour and transparency
function strokeColor(hex, alpha) {
  let c = color(hex);
  c.setAlpha(alpha);
  stroke(c);
}

// CREATE DROPLET
function createDrop(x, y) {

  // Select colours in sequence
  let selectedColour = palette[colourIndex];

  drops.push({
    x: x,
    y: y,
    speed: 0,
    col: selectedColour
  });

  // Move to next colour
  colourIndex++;

  // Restart palette when finished
  if (colourIndex >= palette.length) {
    colourIndex = 0;
  }
}

// DESKTOP CLICK
function mousePressed() {
  createDrop(mouseX, mouseY);
  return false;
}

// MOBILE TOUCH
function touchStarted() {
  createDrop(mouseX, mouseY);
  return false;
}

// PREVENT UNWANTED MOBILE SCROLLING
function touchMoved() {
  return false;
}

// RESIZE CANVAS
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
