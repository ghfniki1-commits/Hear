
let drops = [];
let ripples = [];

let palette = [
  "#FF1744",
  "#eeff00",
  "#174BFF",
  "#B000FF",
  "#A85A20"
];

let colourIndex = 0;
let dropSound;
let soundReady = false;

function setup() {
  createCanvas(windowWidth, windowHeight);

  // Create the sound
  dropSound = new p5.Oscillator("sine");
  dropSound.freq(600);
  dropSound.amp(0);
  dropSound.start();
}

function draw() {
  background(0);

  // DROPLETS
  for (let i = drops.length - 1; i >= 0; i--) {
    let d = drops[i];

    d.speed += 0.35;
    d.y += d.speed;

    noStroke();
    fillColor(d.col, 35);
    ellipse(d.x, d.y, 38, 48);

    fillColor(d.col, 90);
    ellipse(d.x, d.y, 26, 36);

    stroke(255);
    strokeWeight(2);
    fill(d.col);
    ellipse(d.x, d.y, 18, 28);

    // IMPACT WITH BOTTOM
    if (d.y >= height - 10) {

      // Play sound when droplet lands
      playDropSound();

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

    noFill();

    strokeColor(r.col, r.alpha * 0.15);
    strokeWeight(10);
    ellipse(r.x, r.y, r.radius * 2);

    strokeColor(r.col, r.alpha * 0.4);
    strokeWeight(9);
    ellipse(r.x, r.y, r.radius * 2);

    stroke(255, r.alpha);
    strokeWeight(3);
    ellipse(r.x, r.y, r.radius * 2);

    r.radius += r.speed;
    r.alpha -= 5;

    if (r.alpha <= 0) {
      ripples.splice(i, 1);
    }
  }
}

// COLOUR FUNCTIONS
function fillColor(hex, alpha) {
  let c = color(hex);
  c.setAlpha(alpha);
  fill(c);
}

function strokeColor(hex, alpha) {
  let c = color(hex);
  c.setAlpha(alpha);
  stroke(c);
}

// SOUND
function playDropSound() {
  if (!soundReady) return;

  let frequency = random(450, 750);

  dropSound.freq(frequency);
  dropSound.amp(0.25, 0.01);
  dropSound.amp(0, 0.2);
}

// CREATE DROPLET
function createDrop(x, y) {
  // Activate audio after user interaction
  if (!soundReady) {
    userStartAudio();
    soundReady = true;
  }

  let selectedColour = palette[colourIndex];

  drops.push({
    x: x,
    y: y,
    speed: 0,
    col: selectedColour
  });

  colourIndex++;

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

function touchMoved() {
  return false;
}

// RESIZE
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
