let shift = 0;
let direction = 1; // Controls movement direction 1 means expand -1 means shrink
let reflection;
async function setup() {
createCanvas(600, 600);
noFill();
strokeWeight(3);
}
function draw() {
background(10, 10, 25);
let gap = 50; // Distance in pixels between each square
for (let x = gap; x < width; x += gap) { // Loops horizontally across the width
for (let y = gap; y < height; y += gap) { // Loops vertically down the height
push();
translate(x, y);
rotate(radians(frameCount + x)); // this rotates the shape based on current frame and x position
stroke(0, 255, 255, 180);
rect(-15 - shift, -15, 30, 30);
stroke(255, 0, 128, 180);
rect(0, 0, 30, 30);
stroke(255, 255, 0, 180);
rect(15 + shift, 15, 30, 30);
pop();
}
}

shift += 0.3 * direction; // this updates shift amount based on current direction speed
if (shift > 12) { // Checks if square expansion reached maximum limit of 12
direction = -1; // Reverses direction to start shrinking
} else if (shift < 0) { // Checks if square expansion reached minimum limit of 0
direction = 1; // Reverses direction to start expanding again
}
}