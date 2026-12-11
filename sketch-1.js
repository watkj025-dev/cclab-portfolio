function setup() {
// I create a square canvas that is 400 pixels wide and 400 pixels tall
createCanvas(400, 400);
// I turn off outlines for shapes by default
noStroke();
// I define my top and bottom colors for the sky gradient
topcolor = color(50, 140, 210);
bottomcolor = color(230, 130, 200);
// I create an off-screen graphics buffer so I can render the sky once and reuse it
skyBuffer = createGraphics(width, height);
// I loop line-by-line from top to bottom to draw a smooth sky gradient
for (let y = 0; y < height; y++) {
// I calculate how far down the canvas I am (a value from 0 to 1)
let n = map(y, 0, height, 0, 1);
// I blend my top and bottom colors based on my position
let newcolor = lerpColor(topcolor, bottomcolor, n);
// I draw a horizontal line across the buffer using the blended color
skyBuffer.stroke(newcolor);
skyBuffer.line(0, y, width, y);
}
}
function draw() {
// I draw my pre-rendered gradient sky onto the screen
image(skyBuffer, 0, 0);
// I call my custom cloud function to place clouds at specific coordinates
cloud(0, 20);
cloud(240, 35);
cloud(385, 15);
cloud(100, 100);
cloud(305, 125);
cloud(170, 190);
// --- SUN & RAYS SECTION ---
// I save the current drawing settings before moving the origin
push();
// I temporarily move point (0,0) to where I want the center of the sun
translate(200, 80);
// I set the color and thickness for my sun rays
stroke(255, 240, 100);
strokeWeight(2);
// I use a loop to draw 12 rays spread out evenly around the sun
for (let i = 0; i < 12; i++) {
line(0, 30, 0, 50);
rotate(TWO_PI / 12); // I turn the canvas slightly for the next ray
}
// I draw the bright yellow circle for the main sun body
noStroke();
fill(255, 223, 0);
ellipse(0, 0, 55, 55);
// I restore the original grid origin and drawing settings
pop();
// --- HILLS SECTION ---
// I draw the green hill on the left side using a triangle
fill(114, 191, 74);
triangle(0, 170, 215, 385, 0, 400);
// I draw the slightly darker green hill on the right side
fill(64, 168, 77);
triangle(400, 170, 185, 385, 400, 400);
// --- FLAGPOLE SECTION ---
// I draw a grey rectangle for the pole on the left hill
fill(180);
rect(110, 240, 4, 50);
// I draw a red triangle for the flag at the top of the pole
fill(220, 50, 50);
triangle(114, 243, 135, 252, 114, 261);
// --- TREES & GRASS (LEFT HILL) ---
// I draw the first tree (trunk and leaves)
fill(40, 120, 80);
rect(78, 248, 4, 15);
ellipse(80, 245, 20, 20);
// I draw the second tree on the left hill
fill(30, 100, 70);
rect(138, 298, 4, 15);
ellipse(140, 295, 25, 25);
// I draw small lines to look like grass blades on the left hill
stroke(40, 90, 70);
strokeWeight(2);
line(60, 230, 62, 222);
line(65, 233, 67, 225);
line(110, 270, 112, 262);
line(115, 275, 117, 267);
line(150, 310, 152, 302);
noStroke();
// --- TREES & GRASS (RIGHT HILL) ---
// I draw the first tree on the right hill
fill(40, 120, 80);
rect(298, 318, 4, 15);
ellipse(300, 315, 22, 22);
// I draw the second tree on the right hill
fill(30, 100, 70);
rect(258, 288, 4, 15);
ellipse(260, 285, 18, 18);
// I draw small lines for grass blades on the right hill
stroke(30, 70, 60);
strokeWeight(2);
line(320, 330, 322, 322);
line(326, 334, 328, 326);
line(280, 290, 282, 282);
noStroke();
// --- HOUSE SECTION ---
// I draw the light beige wall base for the house
fill(240, 230, 210);
rect(310, 205, 55, 45);
// I draw a reddish triangle for the roof
fill(165, 42, 42);
triangle(305, 205, 337, 175, 370, 205);
// I draw a brown door
fill(100, 60, 30);
rect(330, 225, 15, 25);
// I draw two light blue windows
fill(135, 206, 235);
rect(317, 213, 10, 12);
rect(348, 213, 10, 12);
// --- OVERLAY TINT ---
// I add a translucent pink layer over the entire image to unify the lighting
push();
blendMode(OVERLAY);
fill(255, 150, 200, 40);
rect(0, 0, width, height);
pop();
}
// I build my own reusable helper function to draw fluffy clouds out of three overlapping circles
function cloud(xpos, ypos) {
noStroke();
fill(240, 190, 230);
ellipse(xpos, ypos, 50, 50); // Center circle
ellipse(xpos + 25, ypos, 30, 30); // Right puff
ellipse(xpos - 25, ypos, 40, 40); // Left puff
}
