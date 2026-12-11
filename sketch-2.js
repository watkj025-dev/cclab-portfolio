// I am setting up my global variables for the face attributes across three emoji styles
var faceSize;
var outlineColor;
var eyeWidth, eyeHeight;
var lashLength;
var blushSize, blushAlpha;
var expressionType; // I use this variable to choose between 3 different emoji moods
var lipColorR, lipColorG, lipColorB;
function setup() {
// I am creating a canvas that is exactly 400x400 pixels
createCanvas(400, 400);
// I want the sketch to draw once and wait for a click so it doesn't flicker
noLoop();
}
function draw() {
// I am setting a soft light gray background color so the face pops out
background(240, 243, 245);
// I call my random value function to generate a new face variation
generateFaceValues();
// I call my drawing function to render the face in the center of the canvas
drawFace(width / 2, height / 2);
}
function generateFaceValues() {
// I use mouseX to influence the overall face size between min and max scales
var mouseFactor = map(mouseX, 0, width, 0.9, 1.1);
faceSize = random(300, 350) * mouseFactor;
// I randomly pick which expression tier we are generating (0 = smiling, 1 = kissing/rosy, 2 = dramatic lashes)
expressionType = floor(random(0, 3));
// I let mouseY influence the outline weight (smiling face has an outline, others may not)
outlineColor = random(0, 1);
// I use random() to pick eye sizes depending on the mood
eyeWidth = random(35, 55);
eyeHeight = random(15, 30);
// I tie lash length to mouseY so moving the mouse up/down changes the drama level
var mouseYFactor = map(mouseY, 0, height, 0.5, 1.5);
lashLength = random(5, 35) * mouseYFactor;
// I randomize blush size and opacity so they scale up for the sweeter/glam faces
blushSize = random(40, 75);
blushAlpha = random(100, 200);
// I randomize lip/mouth color for the kissing style
lipColorR = random(200, 230);
lipColorG = random(80, 130);
lipColorB = random(90, 120);
}
function drawFace(x, y) {
// I push the coordinate system to center the face
push();
translate(x, y);
// I draw the orange outline only if outlineColor is high or if it's the smiling face style
if (outlineColor > 0.4 || expressionType === 0) {
stroke(230, 110, 20);
strokeWeight(5);
} else {
noStroke();
}
// I draw the main yellow emoji head circle
fill(255, 215, 0);
ellipse(0, 0, faceSize, faceSize);
// I draw the soft pink blush on the left and right cheeks
noStroke();
fill(255, 120, 120, blushAlpha);
ellipse(-faceSize * 0.28, faceSize * 0.1, blushSize, blushSize * 0.7);
ellipse(faceSize * 0.28, faceSize * 0.1, blushSize, blushSize * 0.7);
// I draw the eyes depending on which expression type was chosen
stroke(70, 40, 20);
strokeWeight(4);
noFill();
if (expressionType === 2) {
// MAX FACE: Closed dramatic eyes with long lashes
arc(-faceSize * 0.22, -faceSize * 0.08, eyeWidth, eyeHeight, 0, PI);
arc(faceSize * 0.22, -faceSize * 0.08, eyeWidth, eyeHeight, 0, PI);
// I draw long individual eyelashes pointing upward
stroke(20);
strokeWeight(2);
line(-faceSize * 0.28, -faceSize * 0.12, -faceSize * 0.32, -faceSize * 0.22);
line(-faceSize * 0.22, -faceSize * 0.14, -faceSize * 0.23, -faceSize * 0.25);
line(-faceSize * 0.16, -faceSize * 0.12, -faceSize * 0.14, -faceSize * 0.22);
line(faceSize * 0.16, -faceSize * 0.12, faceSize * 0.14, -faceSize * 0.22);
line(faceSize * 0.22, -faceSize * 0.14, faceSize * 0.23, -faceSize * 0.25);
line(faceSize * 0.28, -faceSize * 0.12, faceSize * 0.32, -faceSize * 0.22);
} else if (expressionType === 1) {
// MIDDLE FACE: Peaceful downward-slanted closed eyes
arc(-faceSize * 0.22, -faceSize * 0.08, eyeWidth, eyeHeight * 0.8, 0, PI);
arc(sizeFactorCheck = faceSize * 0.22, -faceSize * 0.08, eyeWidth, eyeHeight * 0.8, 0, PI);
} else {
// MIN FACE: Happy upward-arched closed eyes
arc(-faceSize * 0.22, -faceSize * 0.08, eyeWidth, eyeHeight, PI, 0);
arc(faceSize * 0.22, -faceSize * 0.08, eyeWidth, eyeHeight, PI, 0);
}
// I draw the mouth based on the active expression tier using simple arcs and ellipses
stroke(70, 40, 20);
strokeWeight(4);
noFill();
if (expressionType === 0) {
// MIN FACE: Wide gentle smile using an arc
arc(0, faceSize * 0.18, faceSize * 0.35, 30, 0, PI);
} else if (expressionType === 1) {
// MIDDLE FACE: Simple kissing mouth using a small sideways-facing arc instead of a bezier curve
stroke(70, 40, 20);
strokeWeight(3);
noFill();
arc(faceSize * 0.02, faceSize * 0.2, 20, 25, HALF_PI, PI + HALF_PI);
} else {
// MAX FACE: Bold red puckered lips using an ellipse
noStroke();
fill(lipColorR, lipColorG, lipColorB);
ellipse(0, faceSize * 0.22, faceSize * 0.22, faceSize * 0.15);
}
// I restore the drawing state
pop();
}
function mousePressed() {
// I trigger a redraw when the user clicks the mouse to generate a new unique face
redraw();
}