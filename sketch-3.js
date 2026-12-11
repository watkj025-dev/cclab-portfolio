let candleDrip = 150; //this is the variable of the wax dripping this represents the seconds
function setup() {
createCanvas(600, 600);
}
function draw() {
background(20, 20, 35); //making my background like a navy
let s = second(); // connecting the current seconds connected to my computer clock
let m = minute(); // connecting the current minutes connected to my computer clock
//
let h = hour(); // connecting the current hour connected to my computer clock
let candleFlame = map(m, 0, 59, 150, 480);
// converting the minutes into a vertical shape (150–480) so the top of the candle lowers as time passes
fill(255, 180, 50); // orange for the outer flame
noStroke(); //getting rid of black outline
ellipse(300 + random(-2, 2), candleFlame - 25, 20, 35); //making the outer flame random is causing it to flicker from left to right slightly
 fill(255, 240, 100); //making the center flame yellow
ellipse(300, candleFlame - 20, 10, 20); // this draws the smaller flame inside the outer flame
fill(220, 210, 200); //white/beige for candle wax
rectMode(CORNERS); //switchs how the rectanle is drawn make opposite coordinates
rect(250, candleFlame, 350, 500); //drawing the actual body of the candle
// Updating the drip's height position based on the current second so it moves down the candle.
candleDrip = map(s, 0, 59, candleFlame, 500); // connects the wax drip position based on the current second so it moves down the candle
fill(255, 230, 220); //i made it slightly brighter so you can tell the dripping apart from the candle
ellipse(300, candleDrip, 12, 12); //wax drip shape
let candleWax = map(h, 0, 23, 120, 400); // converts the hour of the day (0–23) into a width (120–400) for the melted wax puddle
fill(200, 190, 180); //making the puddle slightly grey to make it more realistic to an actual melting candle and how it gets a slightly discolored look from burning
ellipse(300, 500, candleWax, 30); // makking a ellipse at the base that grows larger as the hours go on
}