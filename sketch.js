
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

// SOUND
let dropOsc;
let audioReady = false;

// SETUP
function setup() {
  createCanvas(windowWidth, windowHeight);

  dropOsc = new p5.Oscillator("sine");
  dropOsc.freq(600);
  dropOsc.amp(0);
  dropOsc.start();
}

// DRAW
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

      // SOUND ONLY WHEN DROPLET LANDS
      playDropSound();

      // CREATE VIBRATION CIRCLES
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

// FILL COLOUR
function fillColor(hex, alpha) {
  let c = color(hex);
  c.setAlpha(alpha);
  fill(c);
}

// STROKE COLOUR
function strokeColor(hex, alpha) {
  let c = color(hex);
  c.setAlpha(alpha);
  stroke(c);
}

// PLAY SOUND
function playDropSound() {
  if (!audioReady) return;

  let frequency = random(450, 750);

  dropOsc.freq(frequency);
  dropOsc.amp(0.2, 0.01);
  dropOsc.amp(0, 0.2);
}

// CREATE DROPLET
function createDrop(x, y) {

  // Activate audio silently on first interaction
  if (!audioReady) {
    userStartAudio();
    audioReady = true;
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

// PREVENT MOBILE SCROLLING
function touchMoved() {
  return false;
}

// RESIZE CANVAS
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
