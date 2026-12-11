/*
My character is a hamster and today is his 5th birthday! His hamster friends and family threw
him
 a surprise birthday party and he's still in shock, but happy that today is his day. Stars
twinkle
 around him and a celebratory hat is placed on his head as he watches the party
commence.
*/
//Upper Body (Jaanay)
/*My character is a mermaid whose wavy blue arms have a mind of their own flapping harder
every time
she gets excited. She’s the keeper of the tides and she sings the sea awake every morning
shell top on
and not a hair out of place. she is showing off her cute shells and her best waviest seaside
dance moves.
She's half mermaid half siren which gives her the blue color.
DESIGN PROCESS: When I designed the upper body, I started with the mermaid's personality
and let that drive every coding choice. Since her arms "have a mind of their own," I didn't
want stiff rectangles. I built each arm out of a chain of circles that shrink from shoulder
to hand, and used a sin() wave so they ripple like water. The wave gets stronger toward the
hand (amp * t), so the shoulder stays steady while the hand flaps the most. To show her
getting excited, pressing the mouse doubles the wave size (12 to 24), so the arms flap harder.
For the torso, I plotted points down the left side (shoulder, bust, waist, hip) and mirrored
them for the right side, so her body stays symmetrical without me drawing both halves by
hand. I drew the arms first so the torso covers the joints and the arms look attached.
Her shell top moves with a small sin() so she feels alive even when she's still,
like she's mid-song waking up the sea. I used ridges and scalloped edges on the shells and
kept them pink so they pop against her siren blue skin. The soft blue line details
(collarbones, belly button) give her shape without outlining her whole body
*/
//Lower Body
//My character is a business man waiting on the platform for the subway to come.
/*
The subway is on a delayed schedule so he is impatient and tapping his feet on the floor
 in anticipation. His pleated work pants flow with the controlled wind of the station tunnels.
 His colors are grey and gloomy, giving insight to his repetitive lackluster life. You can see
 he has placed his briefcase on the platform ground, no longer willing to carry it as he
waits
 forever for the train.
*/
//Full Character
/*
Our full character is a creature that was from a universal collide in time. Time/Space travelers
broke the universal balance with a misuse of their warp machines and set off a kind of big bang.
This led to all universes from all timelines being combined and creatures from them being
merged
together. The hamster from the pet universe, the mermaid from the sea universe and the
buisnessman
from the scientific universe now all need to learn to live together and work as a whole to
continue
their daily lives.
*/
function setup() {
// Maintained the larger canvas layout
createCanvas(400, 600);
background(100);
}
function draw() {
noStroke();
fill(255, 255, 255);
rect(0, 0, 400, 600);
line(0, 150, 400, 150);
// ==========================================
// Head code
// ==========================================
// face - smaller, translated to center nicely over the neck at (200, 148)
push();
// Shifts the origin so the head function centers up directly with the neck
translate(40, 35);
scale(0.8);
drawFace(0, 0);
pop();
// stars around the head
fill("#00a6fb");
// left star
push();
translate(75, 65);
scale(1.2);
rotate(frameCount * 0.009);
drawStarShape(0, 0, 8, 18, 5);
pop();
// upper right star
push();
translate(340, 35);
scale(1.4);
rotate(-frameCount * 0.009);
drawStarShape(0, 0, 8, 18, 5);
pop();
// lower right star
push();
translate(295, 110);
rotate(frameCount * 0.009);
drawStarShape(0, 0, 8, 18, 5);
pop();
// ==========================================
// Upper body code (Jaanay)
// ==========================================
// mermaid torso: blue skin, shell bra, wavy arms
let armWave = mouseIsPressed ? 24 : 12;
let breath = sin(frameCount * 0.05) * 1.5;
let skinBlue = color(90, 175, 225);
// arms first, starting a little inside the body, so the torso covers the joint
drawArm(142, 198, -1, 0, skinBlue, armWave);
drawArm(258, 198, 1, PI, skinBlue, armWave);
drawMermaidTorso(skinBlue, breath);
function drawFace(x, y, w, h) {
// left ear
fill("#ffd166");
ellipse(155, 35, 35, 45);
fill("#FF9DBB");
ellipse(155, 35, 18, 28);
// right ear
fill("#ffd166");
ellipse(250, 35, 35, 45);
fill("#FF9DBB");
ellipse(250, 35, 18, 28);
//neck
fill("#ffd166");
rect(181, 120, 37, 42);
//head
ellipse(200, 75, 100, 120);
// blinking eyes
let blink = frameCount % 130 < 8;
if (blink) {
// closed eyes
fill(0);
rect(168, 62, 15, 3);
rect(208, 62, 15, 3);
} else {
// open eyes
fill(0);
ellipse(175, 60, 15, 25);
ellipse(215, 60, 15, 25);
fill(255);
ellipse(172, 55, 6, 12);
ellipse(212, 55, 6, 12);
}
//nose
fill("red");
ellipse(195, 90, 25, 25);
fill(255);
ellipse(192, 85, 7, 7);
//mouth
fill(0);
ellipse(195, 116, 15, 5);
//cheeks
fill("#ff99c8");
ellipse(165, 85, 15, 15);
ellipse(225, 85, 15, 15);
//birthday hat
push();
translate(220, -10);
rotate(PI / 8);
fill("#80ed99");
triangle(-15, 35, 35, 35, 15, -35);
//hat band
fill("#ff006e");
rect(-15, 27, 50, 8);
//pom pom
fill("#ff006e");
ellipse(15, -35, 12, 12);
//stripes
push();
translate(0, -3);
fill("blue");
//top stripe
quad(2, -1, 23, -1, 21, -8, 4, -8);
//middle stripe
quad(-3, 12, 27, 12, 25, 5, 0, 5);
//bottom stripe
quad(-10, 25, 31, 25, 30, 18, -7, 18);
pop();
pop();
}
function drawStarShape(x, y, radius1, radius2, points) {
let angle = TWO_PI / points;
let halfAngle = angle / 2;
beginShape();
for (let a = 0; a < TWO_PI; a += angle) {
vertex(x + cos(a) * radius2, y + sin(a) * radius2);
vertex(
x + cos(a + halfAngle) * radius1,
y + sin(a + halfAngle) * radius1
);
}
endShape(CLOSE);
}
function drawMermaidTorso(skinColor, bob) {
push();
noStroke();
fill(skinColor);
// neck
rect(185, 148, 30, 30);
// torso outline: points down the LEFT side (shoulder -> bust -> waist -> hip)
let xs = [185, 173, 160, 147, 137, 128, 126, 126, 129, 133, 140, 148, 155, 160, 163, 164, 161,
155, 147, 139, 135, 135];
let ys = [168, 170, 172, 176, 181, 190, 203, 218, 233, 248, 262, 273, 284, 294, 305, 318, 329,
339, 350, 362, 375, 382];
beginShape();
for (let i = 0; i < xs.length; i++) {
vertex(xs[i], ys[i]); // down the left side
}
for (let i = xs.length - 1; i >= 0; i--) {
vertex(400 - xs[i], ys[i]); // back up the right side (mirrored)
}
endShape(CLOSE);
// details
noFill();
stroke(60, 135, 190);
strokeWeight(2);
arc(200, 176, 30, 14, 0, PI); // collarbone dip under the neck
arc(172, 184, 40, 12, PI + 0.3, TWO_PI - 0.2); // left collarbone
arc(228, 184, 40, 12, PI + 0.2, TWO_PI - 0.3); // right collarbone
noStroke();
fill(60, 135, 190);
ellipse(200, 335, 6, 4); // belly button
pop();
// shell bra
push();
stroke(255, 205, 225);
strokeWeight(2);
line(170, 240 + bob, 190, 170);
line(230, 240 + bob, 210, 170);
line(190, 262 + bob, 210, 262 + bob);
pop();
drawShell(172, 258 + bob, 26, -0.2);
drawShell(228, 258 + bob, 26, 0.2);
}
function drawShell(x, y, r, tilt) {
push();
translate(x, y);
rotate(tilt);
noStroke();
fill(255, 190, 215);
arc(0, 0, r * 2, r * 2, PI + 0.4, TWO_PI - 0.4, PIE);
for (let a = PI + 0.4; a <= TWO_PI - 0.4; a += 0.28) {
circle(cos(a) * r, sin(a) * r, r * 0.4);
}
stroke(230, 140, 180);
strokeWeight(1.5);
for (let a = PI + 0.5; a <= TWO_PI - 0.5; a += 0.28) {
line(0, 0, cos(a) * r * 0.95, r * 0.95 * sin(a));
}
noStroke();
fill(240, 150, 190);
ellipse(0, 0, r * 0.5, r * 0.3);
pop();
}
function drawArm(sx, sy, dir, phase, armColor, amp) {
push();
noStroke();
fill(armColor);
let x = sx;
let y = sy;
for (let t = 0; t <= 1; t += 0.033) {
let wave = sin(frameCount * 0.1 - t * 6 + phase) * amp * t;
x = sx + dir * 105 * t - 0.74 * wave;
y = sy + 115 * t + dir * 0.67 * wave;
circle(x, y, lerp(26, 10, t));
}
circle(x, y, 13); // hand
pop();
// ==========================================
// Lower body code (Audrey)
// ==========================================
let yOffset = sin(frameCount * 0.2) * 2;
let xOffset = sin(frameCount * 0.03) * 5;
line(160, 380, 145, 395);
push();
noStroke();
fill(100, 100, 100);
rect(135, 375, 130, 55);
fill('grey');
rect(0, 560, 400, 40);
fill(225, 225, 225);
rect(145, 520, 30, 30);
rect(225, 520, 30, 30);
fill(100, 100, 100);
quad(135, 400, 190, 430, 190 + xOffset, 540, 125 + xOffset, 540);
quad(265, 400, 210, 430, 210 + xOffset, 540, 275 + xOffset, 540);
rect(135, 375, 130, 10);
fill(10, 10, 10);
rect(144, 550, 32, 14);
rect(224, 550, 32, 14);
fill(75, 75, 75);
triangle(147, 406, 133 + xOffset, 540, 148 + xOffset, 540);
triangle(252, 406, 248 + xOffset, 540, 262 + xOffset, 540);
fill(10, 10, 10);
arc(155, 565, 40, 40, -PI, 0, CHORD);
arc(245, 565 + yOffset, 40, 40, -PI, 0, CHORD);
fill(200, 200, 200);
rect(40, 480, 50, 25, 6);
fill(255, 255, 255);
rect(50, 490, 30, 25, 4);
fill(10, 10, 10);
rect(15, 500, 100, 80, 4);
fill(200, 200, 200);
circle(45, 508, 10, 10);
circle(85, 508, 10, 10);
pop();
}
}