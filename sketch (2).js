// ==========================================================
//  ASSIGNMENT 5: PASTE YOUR OPENPROCESSING CODE HERE
//  1. Open your sketch on OpenProcessing, click the </> Code tab
//  2. Select all (Cmd+A), copy (Cmd+C)
//  3. Delete EVERYTHING in this file, then paste (Cmd+V)
//  4. If your sketch uses images/sounds/fonts, put those files
//     in this same folder (projects/assignment-5/)
// ==========================================================

// --- placeholder: shows until you paste your real code ---
function setup() {
  createCanvas(400, 400);
  noStroke();
  textAlign(CENTER, CENTER);
  textFont("Helvetica");
}

function draw() {
  background(244, 242, 236);
  for (let i = 0; i < 12; i++) {
    const a = frameCount * 0.01 + i * (TWO_PI / 12);
    fill(20, 20, 20, 40);
    circle(width / 2 + cos(a) * 110, height / 2 + sin(a) * 110, 18 + sin(frameCount * 0.03 + i) * 8);
  }
  fill(20);
  textSize(14);
  text("Assignment 5", width / 2, height / 2 - 10);
  textSize(11);
  fill(110);
  text("paste your sketch into sketch.js", width / 2, height / 2 + 12);
}
