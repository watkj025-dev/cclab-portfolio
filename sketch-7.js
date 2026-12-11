//Jaanay Watkis
//Critical Computation Fall 26
//Professor Gabe Dekoladenu
// Back to the Source: a Garifuna origin story
// You play a Garifuna teen from New York who travels across Honduras
// to learn our language and figure out Grandpa's voice note.
// Use the arrow keys to walk and the mouse to talk, pick things up and give them.
// Words and lines
let voiceNote = { // Grandpa's voice note, the start of the whole journey
eng: "A river never forgets the mountain it came from. Wherever you go, you carry us with you. Come home and drink from the source." };
let localSaying = { // the saying the beach elder tells you
eng: "Our language is a house our ancestors built. Every word you learn is a door you open. When you speak it, they are home again." };
let grandpaHome = { // what Grandpa says when you finally get home
eng: "I am proud of you. You are a Guerrero. You are Garifuna. Never forget who you are or where you come from." };
let G = { // G holds the short lines so I can reuse them, like G.thankYou
hello: { gar: "Buíti bináafii!", eng: "Good morning!" },
evening: { gar: "Buíti gúnyoun!", eng: "Good evening!" },
greetings: { gar: "Mábuiga!", eng: "Greetings! Welcome!" },
thankYou: { gar: "Seremeiñ!", eng: "Thank you!" },
welcome: { gar: "Welcome, my child.", eng: "" },
lookWater: { gar: "Look by the water.", eng: "" },
followDrums:{ gar: "Follow the drums.", eng: "" },
lookTrees: { gar: "Look by the trees.", eng: "" },
lookStairs: { gar: "Look at the bottom of the stairs.", eng: "" },
findNecklace:{ gar: "Find my necklace.", eng: "" },
bringPot: { gar: "Bring me the pot.", eng: "" },
hungry: { gar: "I'm hungry.", eng: "" },
ask1: { gar: "What do we call this?", eng: "" },
ask2: { gar: "And this one?", eng: "" },
ask3: { gar: "And what is this?", eng: "" },
wisdomDrum: { gar: "The drum speaks first. If you listen, your feet will answer.", eng: "" },
wisdomFarm: { gar: "Plant today, so your grandchildren can eat.", eng: "" },
wisdomGrandma:{ gar: "What you learn at the stove, you never forget. Cook with love and the food will remember you.", eng: "" },
wisdomAunt: { gar: "One hand cannot mash the hudutu. A family does it together.", eng: "" }
};
let histories = { // each place has a title, who tells the story, and the story
home: { title: "New York City", speaker: "",
text: "New York has one of the biggest Garifuna communities outside Central America. Families came here from Honduras starting in the 1940s and 50s, many working on ships, like your grandfather did. But in the city, a lot of kids grow up hearing Garifuna without ever learning to speak it.\n\nYOUR MISSION: Grandpa just sent you a voice note in Garifuna, and you can't understand it. Your mission is to decode it. Garifuna is an endangered language. Travel across Honduras, learn its words before they are lost, and make your way to Grandpa so you can finally answer him.",
howTo: "1. ARROW KEYS walk. Walk off a glowing white arrow to go to the next screen.\n2. CLICK a person to talk. They speak Garifuna. Click TRANSLATE to understand them.\n3. Their words are clues. FIND the glowing object they ask for and click it to pick it up (your bag holds 3). \n4. CLICK the person again while you carry it to give it. They teach you its Garifuna word.\n5. Collect all 12 words in your journal to decode Grandpa's voice note." },
beach: { title: "Roatán · Punta Gorda", speaker: "Beach elder",
text: "Welcome, child. Our ancestors were West African and Indigenous Caribbean people who became one nation on the island of St. Vincent. They fought the British for years to stay free. In 1797 the British forced them off St. Vincent and left about 2,000 survivors here on Roatán. On April 12, 1797, they landed on this beach. That is what the sign means. Punta Gorda was the first Garifuna town in Honduras, and from here our people spread along the coast with their language, music and food." },
ruins: { title: "Copán Ruinas", speaker: "Maya elder",
text: "Welcome to Copán. Long before the Garifuna came, this was a great Maya city, strongest from about 400 to 800 AD. Kings built temples and carved their history in stone. Our Hieroglyphic Stairway has more than 2,000 carved signs, the longest Maya text ever found. The Maya are one of the Indigenous peoples of Honduras. Like the Garifuna, we kept our languages alive through hard times." },
grandma: { title: "La Ceiba", speaker: "Grandma",
text: "My child, you made it! La Ceiba sits on the Caribbean coast. It is named after a giant ceiba tree that once grew by the docks. Garifuna towns like Corozal and Sambo Creek are just outside the city, and every May we throw one of the biggest carnivals in Central America. This is where I was born, and where I learned to cook everything I cook for you." },
grandpa: { title: "Masca, Omoa", speaker: "Grandpa",
text: "Masca is a Garifuna village by the sea near Omoa, close to the border with Guatemala. Omoa has a stone fortress the Spanish built in the 1700s to guard the coast. Our family, the Guerreros, has lived here for generations. Guerrero means warrior. Come up to the porch, I have been waiting for you." }
};
// Variables
let scene = "title"; // which screen we're on
let part = 0; // some places have more than one screen
let player; // made from the Player class in resetGame()
let people = []; // every person in the game
let items = []; // every item you can find
let pins = []; // the 4 places on the map
let words = []; // every item whose word I've learned
let message = ""; // what the text box says
let translation = ""; // the English, hidden until you click Translate
let translated = false; // true after you click Translate
let journalOpen = false; // true when the journal is open
let showHistory = false; // true when a history card is showing
let historyPage = 0; // 0 is the story, 1 is the how-to-play page
let grandpaStep = 0; // how far you are in the talk with Grandpa
let topY = 40; // how far up and down the player can walk
let bottomY = 236; // the lowest spot the player can walk to
let notes = []; // the falling drum tiles
let notesMade = 0; // how many tiles have dropped so far
let hits = 0; // how many tiles you hit
let drumState = "ready"; // "ready", "play", "win" or "lose"
let drumTimer = 0; // counts frames so a new tile drops every 40
let flash = ""; // the word that pops up, "Nice!" or "Miss"
let flashTimer = 0; // how long that word stays on screen
let laneX = [370, 425, 480, 535]; // where each of the 4 lanes is
let laneKey = ["←", "↑", "↓", "→"]; // the arrow shown in each lane
let dancers = []; // the jangunoo dancers in the street
let streetState = "ready"; // "ready", "play" or "win"
let bumpTimer = 0; // how long the "Oops" message stays
let boyLook = { skin: "#8d5524", hair: "dreads", hairColor: "#1b1410", top: "#2f6fd6", bottom:
"#1f2a44" }; // the boy has dreads
let girlLook = { skin: "#8d5524", hair: "afro", hairColor: "#1b1410", top: "#f4c430", bottom:
"#e0a400" }; // the girl has an afro
let drummerLook = { skin: "#4a2c17", hair: "short", hairColor: "#1b1410", top: "#ecf0f1", bottom:
"#2c3e50" }; // all the drummers share this look
// Setup and draw
function setup() { // runs once at the start
createCanvas(600, 400); // the canvas is 600 wide and 400 tall
textFont("monospace");
resetGame(); // sets up everything for a new game
}
function draw() { // runs over and over, about 60 times a second
switch (scene) { // switch picks which screen to draw based on scene
case "title": drawTitle(); break;
case "home": drawHome(); break;
case "map": drawMap(); break;
case "beach": drawBeach(); break;
case "drums": drawDrums(); break;
case "ruins": drawRuins(); break;
case "grandma": drawGrandma(); break;
case "street": drawStreet(); break;
case "grandpa": drawGrandpa(); break;
case "end": drawEnd(); break;
}
}
function resetGame() { // puts everything back to how it starts, used for Play Again
player = new Player(); // a brand new player with an empty bag
words = []; // no words learned yet
grandpaStep = 0;
drumState = "ready";
streetState = "ready";
journalOpen = false;
say("", "");
makeItems(); // build all 12 items
makePeople(); // build all the people
pins = [ // only Roatán is open at the start
{ name: "Roatán", x: 305, y: 72, scene: "beach", open: true, done: false, ly: -20 },
{ name: "Copán", x: 69, y: 203, scene: "ruins", open: false, done: false, ly: 25 },
{ name: "La Ceiba", x: 268, y: 123, scene: "grandma", open: false, done: false, ly: 25 },
{ name: "Masca, Omoa", x: 156, y: 128, scene: "grandpa", open: false, done: false, ly: -22 }
];
scene = "title";
}
function goToScene(name) { // changes the screen and puts the player in the right spot
scene = name;
part = 0;
journalOpen = false;
topY = 40;
bottomY = 236;
if (histories[name]) showHistory = true; // if this place has a history card, show it
player.y = 200;
if (name == "home") { player.x = 60; say("New York. Your phone buzzes: a voice note from Grandpa. Walk to the desk and CLICK the glowing phone.", ""); }
if (name == "map") say("CLICK the glowing pin to travel.", "");
if (name == "beach") { player.x = 30; say("Roatán, Punta Gorda. CLICK people to talk and glowing things to pick up.", ""); }
if (name == "ruins") { player.x = 30; say("Copán Ruinas.", ""); }
if (name == "grandma") { player.x = 480; say("La Ceiba. Grandma's house.", ""); }
if (name == "grandpa") { player.x = 40; say("Masca, Omoa. Grandpa is on the porch.", ""); }
if (name == "drums") resetDrums();
if (name == "street") resetStreet();
}
function say(text, english) { // every line in the game goes through here
message = text; // what you see in the text box
translation = english; // the English, saved for the Translate button
translated = false; // hide the English until you click Translate
}
// Classes
class Player { // the character you play
constructor() {
this.x = 60;
this.y = 200;
this.look = boyLook; // changes to girlLook if you pick the girl
this.bag = []; // the bag holds up to 3 items
this.walking = false; // true while an arrow key is held down
}
move() { // walk with the arrow keys
this.walking = false;
if (keyIsDown(LEFT_ARROW)) { this.x -= 3; this.walking = true; }
if (keyIsDown(RIGHT_ARROW)) { this.x += 3; this.walking = true; }
if (keyIsDown(UP_ARROW)) { this.y -= 3; this.walking = true; }
if (keyIsDown(DOWN_ARROW)) { this.y += 3; this.walking = true; }
this.x = constrain(this.x, 0, 568); // constrain keeps you from walking off the screen
this.y = constrain(this.y, topY, bottomY);
}
show() {
let step = -1;
if (this.walking) step = floor(frameCount / 8) % 2; // switches between two leg poses every 8 frames
drawCharacter(this.x, this.y, this.look, step);
}
isNear(x, y) { // true if you're close enough to talk or pick something up
return dist(this.x + 16, this.y + 40, x, y) < 90; // dist measures the distance from your feet
}
has(name) { // checks if a certain item is in your bag
for (let it of this.bag) {
if (it.name == name) return true;
}
return false;
}
pickUp(item) { // puts an item in your bag
if (this.bag.length == 3) { // the bag is already full
say("Your bag is full (3 things). Give something away first.", "");
return;
}
this.bag.push(item); // push adds the item to the end of the bag
item.found = true; // so it stops showing on the ground
if (item.name == "Grandpa's voice note") {
say("Grandpa's voice note plays. It's all in Garifuna and you can't understand it yet. Go out the door on the right.", "");
} else {
say("You picked up the " + item.name + ".", "");
}
}
give(person) { // hand someone the item they asked for
for (let i = 0; i < this.bag.length; i++) {
let item = this.bag[i];
if (item.name == person.wants) { // is this the thing they wanted?
this.bag.splice(i, 1); // splice takes it out of the bag
person.done = true; // they're helped now
person.greeted = true;
learnWord(item); // adds the word to your journal
say(person.name + ": \"" + item.word + "\" " + G.thankYou.gar + " \"" + item.piece + "\" * New words for Grandpa *",
"\"" + item.word + "\" means " + item.meaning + ". Thank you! And a piece of Grandpa's message: \"" + item.piece + "\" = \"" + item.pieceEng + "\"");
checkPlaceDone(); // is everyone in this place helped yet?
}
}
}
}
class Person { // everyone you can talk to
constructor(name, x, y, scene, part, look, wants, greet, lines) {
this.name = name;
this.x = x;
this.y = y;
this.scene = scene;
this.part = part;
this.look = look;
this.wants = wants; // the item they need, or "" if they don't need anything
this.greet = greet; // what they say when you walk up, or null if they don't greet you
this.lines = lines; // what they say each time you click them
this.lineNum = 0; // which line they say next
this.done = false; // true after you give them what they need
this.greeted = false; // so they only greet you once each time you walk up
}
show() { // draws the person, their name and a ? or a heart
drawCharacter(this.x, this.y, this.look, -1);
textAlign(CENTER, BOTTOM);
textSize(10);
fill(255);
text(this.name, this.x + 16, this.y - 4);
let near = player.isNear(this.x + 16, this.y + 40); // true if you're standing close
if (near && !this.greeted && this.greet != null && !showHistory) { // greet you once when you walk up, if they have a greeting
this.greeted = true;
if (this.done) say(this.name + ": \"" + G.thankYou.gar + "\"", G.thankYou.eng);
else say(this.name + ": \"" + this.greet.gar + "\"", this.greet.eng);
}
if (!near) this.greeted = false; // when you walk away they can greet you again
if (this.done) { // a heart means you already helped them
fill("#e74c3c");
textSize(16);
text("♥", this.x + 16, this.y - 16);
} else if (this.wants != "") { // a ? means they need something
fill(255);
rect(this.x + 8, this.y - 34, 16, 16, 4);
fill("#e67e22");
textSize(12);
text("?", this.x + 16, this.y - 20);
}
}
talk() { // runs when you click someone
this.greeted = true;
if (this.done) {
say(this.name + ": \"" + G.thankYou.gar + "\"", G.thankYou.eng);
return;
}
let line = this.lines[this.lineNum]; // the line they say this time
this.lineNum++; // next time they'll say the next line
if (this.lineNum == this.lines.length) this.lineNum = 0; // after the last line, start over from the first
if (line == "HISTORY") { // this line opens the history card again
showHistory = true;
return;
}
if (!line.act) say(this.name + ": " + line.gar, ""); // plain lines with no action, already in English
else say(this.name + ": \"" + line.gar + "\" (" + line.act + ")", line.eng);
if (this.lineNum != 0) message = message + " (click again)"; // tells you they have more to say
}
isClicked() { // true if the mouse is on this person
return mouseX > this.x && mouseX < this.x + 32 && mouseY > this.y - 10 && mouseY < this.y
+ 64;
}
}
class Item { // everything you can pick up
constructor(name, x, y, scene, part, word, meaning, piece, pieceEng) {
this.name = name;
this.x = x;
this.y = y;
this.scene = scene;
this.part = part;
this.word = word; // the Garifuna word it teaches you
this.meaning = meaning; // what the word means
this.piece = piece; // one piece of Grandpa's message in Garifuna
this.pieceEng = pieceEng; // the same piece in English
this.found = false; // true once it's in your bag
this.learned = false; // true once you've learned its word
}
show() {
noStroke();
let glow = sin(frameCount * 0.08) * 4; // sin makes the glow grow and shrink smoothly
fill(255, 230, 120, 70);
circle(this.x, this.y, 46 + glow);
drawIcon(this.name, this.x, this.y);
}
isClicked() { // true if the mouse is on this item
return dist(mouseX, mouseY, this.x, this.y) < 20;
}
}
function learnWord(item) { // adds an item's word to the journal
if (item.learned) return; // stop if we already learned it
item.learned = true;
item.found = true;
words.push(item); // the journal shows everything in words
}
function findItem(name) { // finds an item by its name
for (let it of items) {
if (it.name == name) return it;
}
}
// Items and people
// Every item teaches you a word and one piece of Grandpa's message, in order.
// The words come from the Garifuna Living Dictionary, and garawoun comes from my family.
function makeItems() {
items = []; // start with an empty list
items.push(new Item("Grandpa's voice note", 275, 166, "home", 0, "áragutii", "grandfather",
"dúna", "A river")); // name, x, y, scene, part, word, meaning, piece of the message, piece in English
items.push(new Item("Sand dollars", 520, 128, "beach", 0, "ágei", "shell", "never", "never"));
items.push(new Item("Coco bread", 470, 238, "beach", 2, "féin", "bread", "bulíyei", "forgets"));
items.push(new Item("Drum", -50, -50, "drums", 0, "garawoun", "drum", "wûbü", "the mountain")); // x and y are -50 because you win it in the drum game, not find it
items.push(new Item("Jade stone", 452, 120, "ruins", 1, "árubana", "green", "came from", "it came from."));
items.push(new Item("Cacao pod", 318, 272, "ruins", 1, "gábu", "cacao", "wherever you go",
"Wherever you go,"));
items.push(new Item("Sugar cane", 36, 120, "ruins", 0, "gániyesi", "sugar cane", "barû", "you carry"));
items.push(new Item("Grandma's jewelry", 540, 86, "grandma", 0, "iyánrii", "necklace", "us, with you", "us with you."));
items.push(new Item("Macheteada", 330, 182, "grandma", 0, "fulúwaaru", "dough", "giríbu",
"Come back"));
items.push(new Item("Hudutu pot", 76, 92, "grandma", 0, "fáluma", "coconut", "múna",
"home"));
items.push(new Item("Baleadas", -50, -50, "street", 0, "durúdiya", "tortilla", "gurá", "and drink")); // you win this in the festival street
items.push(new Item("Grandpa's last word", -50, -50, "grandpa", 0, "barúgua únguwaü", "to be proud", "the source", "from the source.")); // Grandpa gives you this one at the end
}
function makePeople() {
people = []; // start with an empty list
people.push(new Person("Beach elder", 120, 150, "beach", 0, // Roatán: the elder tells the history and wants Grandpa's voice note
{ skin: "#5c3a1e", hair: "wrap", hairColor: "#c0392b", top: "#c0392b", bottom: "#c0392b" },
"Grandpa's voice note", G.greetings, [
"HISTORY",
{ gar: G.welcome.gar, eng: G.welcome.eng, act: "she opens her arms" },
{ gar: localSaying.eng, eng: "", act: "she holds your hands" },
{ gar: "You have a voice note from your grandfather? Click me while you carry your phone.",
eng: "" }
]));
people.push(new Person("Kid by the boats", 150, 170, "beach", 1, // this kid doesn't greet you, so greet is null
{ skin: "#7a4a26", hair: "short", hairColor: "#1b1410", top: "#e67e22", bottom: "#34495e" },
"Sand dollars", null, [
{ gar: G.lookWater.gar, eng: G.lookWater.eng, act: "draws a five-petal flower in the sand" }
]));
people.push(new Person("Baker", 400, 140, "beach", 1,
{ skin: "#6b4226", hair: "wrap", hairColor: "#27ae60", top: "#27ae60", bottom: "#27ae60" },
"Coco bread", G.hello, [
{ gar: G.followDrums.gar, eng: G.followDrums.eng, act: "pats an empty bread basket" }
]));
people.push(new Person("Drummer", 300, 130, "beach", 2, drummerLook, "", G.evening, [ // the drummer only talks and doesn't need anything
{ gar: G.wisdomDrum.gar, eng: G.wisdomDrum.eng, act: "taps a slow beat" },
{ gar: "Help everyone in the village, then the arrow to the drum circle opens. Walk right to join us!", eng: "" }
]));
people.push(new Person("Maya elder", 140, 150, "ruins", 0, // Copán: the elder tells the history and gives a riddle
{ skin: "#a0673a", hair: "short", hairColor: "#bdbdbd", top: "#d35400", bottom: "#ecf0f1" },
"Jade stone", null, [
"HISTORY",
{ gar: "My riddle: green as the forest, cool as the river, I wait where the stairs reach the sky.",
eng: "" }
]));
people.push(new Person("Farmer", 380, 170, "ruins", 0,
{ skin: "#a0673a", hair: "hat", hairColor: "#e9c46a", top: "#16a085", bottom: "#5d4037" },
"Sugar cane", G.hello, [
{ gar: G.lookTrees.gar, eng: G.lookTrees.eng, act: "points far to the left" },
{ gar: G.wisdomFarm.gar, eng: G.wisdomFarm.eng, act: "pats the soil" }
]));
people.push(new Person("Guide", 110, 160, "ruins", 1,
{ skin: "#8a5a32", hair: "hat", hairColor: "#e9c46a", top: "#2c3e50", bottom: "#7f8c8d" },
"Cacao pod", null, [
{ gar: G.lookStairs.gar, eng: G.lookStairs.eng, act: "points at the temple" }
]));
people.push(new Person("Grandma", 200, 110, "grandma", 0, // La Ceiba: Grandma wants her necklace
{ skin: "#5c3a1e", hair: "wrap", hairColor: "#f4c430", top: "#e74c3c", bottom: "#e74c3c" },
"Grandma's jewelry", G.greetings, [
{ gar: G.welcome.gar, eng: G.welcome.eng, act: "hugs you tight" },
{ gar: G.findNecklace.gar, eng: G.findNecklace.eng, act: "touches her neck, looks at the dresser" },
{ gar: G.wisdomGrandma.gar, eng: G.wisdomGrandma.eng, act: "stirs the pot" }
]));
people.push(new Person("Auntie", 120, 180, "grandma", 0,
{ skin: "#6b4226", hair: "afro", hairColor: "#2b1d14", top: "#8e44ad", bottom: "#8e44ad" },
"Hudutu pot", G.hello, [
{ gar: G.bringPot.gar, eng: G.bringPot.eng, act: "mimes mashing plantain" },
{ gar: G.wisdomAunt.gar, eng: G.wisdomAunt.eng, act: "smiles at the whole family" }
]));
people.push(new Person("Cousin", 430, 170, "grandma", 0,
{ skin: "#7a4a26", hair: "short", hairColor: "#1b1410", top: "#1abc9c", bottom: "#34495e" },
"Macheteada", null, [
{ gar: G.hungry.gar, eng: G.hungry.eng, act: "rubs his belly, looks at the table" }
]));
people.push(new Person("Grandpa", 430, 150, "grandpa", 0, // Masca, Omoa: Grandpa is handled in grandpaClick()
{ skin: "#4a2c17", hair: "hat", hairColor: "#e9c46a", top: "#f5f5f5", bottom: "#5d4037" },
"", null, []));
}
function findPerson(name) { // finds a person by their name
for (let p of people) {
if (p.name == name) return p;
}
}
function placeHelped(place) { // if anyone still needs something, the answer is false
for (let p of people) {
if (p.scene == place && p.wants != "" && !p.done) return false;
}
return true;
}
function checkPlaceDone() { // tells you where to go next once a place is done
if (scene == "beach" && placeHelped("beach")) message += " The drummers are calling you! Walk to the far right.";
if (scene == "ruins" && placeHelped("ruins")) message += " Copán is complete! Walk right to go back to the map.";
if (scene == "grandma" && placeHelped("grandma")) message += " Everyone is fed! The festival is starting. Go out the door on the left.";
}
// Scenes
function drawTitle() { // the first screen where you pick boy or girl
background("#1a1f4a");
drawStars();
fill(255, 250, 220);
circle(520, 60, 40);
fill("#1a1f4a");
circle(530, 54, 34);
drawSkyline();
textAlign(CENTER, CENTER);
textStyle(BOLD);
textSize(34);
fill("#f4c430");
text("BACK TO THE SOURCE", 300, 60);
textStyle(NORMAL);
textSize(12);
fill(255);
text("a Garifuna origin story", 300, 92);
drawCard(150, "BOY", boyLook);
drawCard(320, "GIRL", girlLook);
fill(0, 160);
rect(190, 270, 220, 22, 6);
rect(110, 352, 380, 34, 6);
fill(255);
text("Click who you want to play", 300, 281);
textSize(11);
text("ARROW KEYS: walk MOUSE: talk, pick up, give", 300, 369);
}
function drawCard(x, label, look) { // a box with a character you can click
stroke(255);
strokeWeight(2);
if (overBox(x, 125, 130, 135)) stroke("#f4c430"); // the outline turns yellow when the mouse is over it
fill(255, 40);
rect(x, 125, 130, 135, 8);
noStroke();
fill(255);
textSize(14);
text(label, x + 65, 143);
drawCharacter(x + 49, 175, look, -1);
}
function drawHome() { // your bedroom in New York
noStroke();
fill("#5b4b8a"); rect(0, 40, 600, 110); // wall
fill("#8a5a3c"); rect(0, 150, 600, 160); // floor
fill("#2b2f6b"); rect(60, 56, 120, 74); // window
drawWindowSkyline(60, 56); // the New York night outside the window
stroke("#ddd"); strokeWeight(4); noFill();
rect(60, 56, 120, 74);
line(120, 56, 120, 130);
noStroke();
drawBunting(200, 52, 500);
fill("#f4c430"); rect(250, 70, 50, 60); // poster: Garifuna flag
fill("#111"); rect(256, 78, 38, 20);
fill("#fff"); rect(256, 102, 38, 20);
fill("#3a2a1a"); rect(20, 150, 170, 80); // bed
fill("#4f7ed8"); rect(26, 160, 158, 60);
fill("#f4f4f4"); rect(30, 152, 40, 24);
fill("#6d4c33"); rect(225, 178, 100, 16); rect(230, 194, 8, 40); rect(312, 194, 8, 40); // desk
fill("#c0392b"); rect(330, 240, 140, 50, 6); // rug
fill("#f4c430"); rect(340, 248, 120, 34, 4);
fill("#7b4a2a"); rect(530, 70, 60, 150); // door
fill("#5e3720"); rect(538, 80, 44, 60); rect(538, 150, 44, 60);
playScreen("New York");
}
function drawMap() { // the Honduras map where you pick the next place
background("#2e86c1");
fill(255, 120);
textAlign(CENTER, CENTER);
textSize(10);
text("GUATEMALA", 60, 150);
text("EL SALVADOR", 110, 330);
text("NICARAGUA", 470, 270);
text("Caribbean Sea", 470, 60);
stroke("#1e5631"); // the outline of Honduras
strokeWeight(3);
fill("#58b368");
let outline = [149,128, 170,117, 200,120, 251,125, 310,121, 336,111, 378,111, 421,106,
455,117, 498,138, 548,168, 578,189, 540,194, 480,206, 421,228, 387,258, 361,279, 328,270,
293,287, 272,308, 268,334, 225,361, 200,347, 183,325, 132,287, 81,274, 51,239, 68,223,
77,194, 115,172, 136,151]; // the corners of Honduras, two numbers (x, y) per point
beginShape();
for (let i = 0; i < outline.length; i += 2) vertex(outline[i], outline[i + 1]); // jump by 2 so each loop uses one x and one y
endShape(CLOSE);
ellipse(259, 96, 18, 8); // Bay Islands
ellipse(300, 74, 44, 10);
ellipse(344, 66, 16, 8);
noStroke();
fill("#1e5631");
textSize(16);
text("HONDURAS", 300, 210);
for (let p of pins) { // draw each place on the map
stroke(0);
strokeWeight(2);
fill(255, 60);
if (p.open) { // the place you can go next glows
fill(255, 230, 120, 90);
circle(p.x, p.y, 34 + sin(frameCount * 0.1) * 6);
fill("#f4c430");
}
if (p.done) fill("#27ae60"); // places you finished turn green
circle(p.x, p.y, 20);
noStroke();
fill(255);
textSize(11);
text(p.name, p.x, p.y + p.ly);
}
drawTopBar("Honduras");
drawDialogue(380, 330, 210, 60);
if (journalOpen) drawJournal();
}
function drawBeach() { // Roatán, Punta Gorda, with 3 screens
noStroke();
fill("#9fd8ec"); rect(0, 40, 600, 40); // sky
drawSea(80, 34);
fill("#f2d79b"); rect(0, 112, 600, 198); // sand
if (part == 0) {
drawBoat(300, 112);
drawPalm(30, 150);
drawPalm(560, 190);
fill("#6d4c33"); rect(236, 180, 6, 34); // the 1797 sign
fill("#a0764f"); rect(196, 146, 86, 36);
fill("#f4c430");
textAlign(CENTER, CENTER);
textSize(11);
text("1797", 239, 157);
fill(255);
textSize(8);
text("click to read", 239, 172);
}
if (part == 1) {
drawHouse(220, "#e74c3c");
drawHouse(320, "#3498db");
drawHouse(470, "#f1c40f");
drawBunting(0, 72, 600);
drawPalm(40, 140);
drawBoat(80, 112);
}
if (part == 2) {
drawPalm(60, 160);
drawPalm(520, 140);
fill("#5d4037"); rect(220, 220, 40, 10); // fire
fill("#e67e22"); triangle(224, 220, 240, 190 - frameCount % 10, 256, 220);
drawDrum(360, 150);
}
playScreen("Roatán · Punta Gorda");
}
function drawRuins() { // Copán, with 2 screens
noStroke();
fill("#bfe3e6"); rect(0, 40, 600, 40); // sky
fill("#2e7d32"); rect(0, 80, 600, 50); // jungle
fill("#a1887f"); rect(0, 130, 600, 180); // ground
if (part == 0) {
drawStela(60, 150);
drawStela(250, 130);
drawStela(520, 140);
for (let i = 0; i < 4; i++) { // sugar cane
fill("#7cb342");
rect(14 + i * 12, 80, 6, 70);
}
} else {
for (let i = 0; i < 6; i++) { // temple stairs
fill("#9e9e9e");
if (i % 2 == 0) fill("#8a8a8a");
rect(310 + i * 20, 270 - i * 28, 280 - i * 40, 28);
}
drawStela(200, 140);
}
playScreen("Copán Ruinas");
}
function drawGrandma() { // Grandma's house in La Ceiba
noStroke();
fill("#f5cba7"); rect(0, 40, 600, 110); // wall
for (let x = 0; x < 600; x += 20) { // tile floor
for (let y = 150; y < 310; y += 20) {
fill("#c9b99a");
if ((x + y) % 40 == 0) fill("#e8e1d0");
rect(x, y, 20, 20);
}
}
fill("#87ceeb"); rect(250, 56, 100, 70); // window
drawBunting(360, 52, 600);
fill("#555"); rect(30, 100, 140, 70); // stove
fill("#333"); rect(40, 106, 50, 8); rect(110, 106, 50, 8);
fill("#8d6e63"); rect(260, 190, 140, 20); // table
fill("#6d4c41"); rect(268, 210, 8, 30); rect(384, 210, 8, 30);
fill("#a1887f"); rect(500, 92, 70, 90); // dresser
fill("#8d6e63"); rect(506, 102, 58, 20); rect(506, 128, 58, 20); rect(506, 154, 58, 20);
fill("#7b4a2a"); rect(0, 90, 20, 140); // door
playScreen("La Ceiba · Grandma's house");
}
function drawGrandpa() { // Grandpa's house in Masca, Omoa
noStroke();
fill("#ffc58a"); rect(0, 40, 600, 30); // sunset sky
drawSea(70, 40);
fill("#f2d79b"); rect(0, 110, 600, 200);
drawPalm(40, 140);
drawPalm(300, 120);
fill("#5dade2"); rect(360, 80, 220, 120); // house
fill("#95a5a6"); rect(350, 66, 240, 16);
fill("#7b4a2a"); rect(380, 120, 30, 80);
fill("#a0764f"); rect(340, 200, 260, 16); // porch
rect(160, 140, 86, 24); // sign
fill(255);
textAlign(CENTER, CENTER);
textSize(9);
text("GUERRERO", 203, 152);
playScreen("Masca, Omoa");
if (grandpaStep == 99 && !journalOpen) drawButton("Continue", 470, 356, 110, 26); // shows up after Grandpa says he's proud of you
}
function drawEnd() { // the last screen with the whole family
background("#ff9a6b");
noStroke();
fill("#ffe08a");
arc(300, 200, 120, 120, PI, TWO_PI); // sun
fill("#c0587e"); rect(0, 200, 600, 60); // sea
fill("#e0b77a"); rect(0, 260, 600, 140); // sand
drawPalm(40, 280);
drawPalm(560, 290);
drawBunting(0, 20, 600);
let family = [findPerson("Auntie").look, findPerson("Grandma").look, player.look,
findPerson("Grandpa").look, findPerson("Cousin").look]; // you stand in the middle of the family
for (let i = 0; i < 5; i++) drawCharacter(170 + i * 54, 236, family[i], -1);
fill(255);
textAlign(CENTER, CENTER);
textSize(24);
text("Back to the Source", 300, 70);
textSize(12);
text("Saving the language starts at home.", 300, 102);
text("You learned " + words.length + " Garifuna words.", 300, 122);
drawButton("Play again", 230, 340, 140, 36);
}
function playScreen(placeName) { // draws everything on a screen where you can walk around
for (let it of items) {
if (it.scene == scene && it.part == part && !it.found) it.show(); // only items in this screen that you haven't picked up
}
for (let p of people) {
if (p.scene == scene && p.part == part) p.show(); // only people who stand on this screen
}
if (!showHistory) { // you can't walk while the history card is open
player.move();
checkEdges();
}
player.show();
drawArrows();
drawTopBar(placeName);
drawDialogue(10, 310, 580, 80);
if (journalOpen) drawJournal();
if (showHistory) drawHistory();
}
function checkEdges() { // what happens when you walk off the left or right side
if (player.x >= 568) { // you walked off the right side
if (scene == "home") {
if (findItem("Grandpa's voice note").found) goToScene("map"); // you can only leave once you have the phone
else say("Wait! Grab your phone from the desk first.", "");
} else if (scene == "beach" && part < 2) {
part++; // go to the next screen of the beach
player.x = 20; // start at the left edge of the new screen
} else if (scene == "beach") {
if (placeHelped("beach")) goToScene("drums");
else say("The drummers want you to help the village first.", "");
} else if (scene == "ruins" && part == 0) {
part = 1;
player.x = 20;
} else if (scene == "ruins") {
if (placeHelped("ruins")) {
pins[1].done = true;
pins[2].open = true;
goToScene("map");
} else say("Help everyone at Copán before you leave.", "");
}
}
if (player.x <= 0) { // you walked off the left side
if ((scene == "beach" || scene == "ruins") && part > 0) {
part--; // go back one screen
player.x = 540;
} else if (scene == "grandma") {
if (placeHelped("grandma")) goToScene("street");
else say("Grandma's family still needs your help.", "");
}
}
}
function drawArrows() { // white arrows show where you can walk out
fill(255);
stroke(0);
strokeWeight(2);
if (scene == "home" || scene == "beach" || scene == "ruins") triangle(570, 190, 592, 206, 570,
222);
if (part > 0 || scene == "grandma") triangle(30, 190, 8, 206, 30, 222);
noStroke();
}
function drawHistory() { // the card with the history of each place
let h = histories[scene];
let title = h.title;
let body = h.text;
if (historyPage == 1) { // page 2 of the New York card is how to play
title = "How to play";
body = h.howTo;
}
fill(0, 140); // darkens everything behind the card
rect(0, 40, 600, 360);
fill("#fdf6e3");
stroke("#7b4a2a");
strokeWeight(4);
rect(40, 50, 520, 300, 8);
noStroke();
fill("#7b4a2a");
textAlign(CENTER, TOP);
textSize(17);
text(title, 300, 74);
let textX = 64;
if (h.speaker != "" && historyPage == 0) { // show who is telling the story
drawCharacter(66, 130, findPerson(h.speaker).look, -1);
fill("#7b4a2a");
textSize(10);
text(h.speaker, 82, 200);
textX = 116;
}
fill("#2c3e50");
textAlign(LEFT, TOP);
textSize(11.5);
textLeading(16);
text(body, textX, 102, 536 - textX, 196);
if (h.howTo && historyPage == 0) drawButton("Next", 240, 304, 120, 32);
else drawButton("Begin", 240, 304, 120, 32);
}
// Mini-games
function resetDrums() { // gets the drum game ready to play again
notes = [];
notesMade = 0;
hits = 0;
drumTimer = 0;
drumState = "ready";
}
function drawDrums() { // the punta drum game
background("#2a1f4a");
drawStars();
noStroke();
fill("#c9a46a");
rect(0, 190, 350, 210); // the sand the drummers and dancer stand on
drawCharacter(40, 150, drummerLook, -1); // the four drummers
drawCharacter(270, 150, drummerLook, -1);
drawCharacter(70, 230, drummerLook, -1);
drawCharacter(240, 230, drummerLook, -1);
drawDrum(60, 196);
drawDrum(290, 196);
drawDrum(90, 276);
drawDrum(260, 276);
let jump = 0; // the dancer jumps when you hit a note
if (flashTimer > 0 && flash == "Nice!") jump = -10;
drawCharacter(154, 180 + jump, { skin: "#6b4226", hair: "wrap", hairColor: "#f4c430", top:
"#e74c3c", bottom: "#e74c3c" }, -1);
for (let i = 0; i < 4; i++) { // the four lanes
fill(255, 40);
rect(laneX[i], 44, 44, 346, 4);
fill(255, 160);
textAlign(CENTER, CENTER);
textSize(20);
text(laneKey[i], laneX[i] + 22, 340);
}
fill(255, 230, 120);
rect(362, 318, 228, 4); // the yellow line you hit the notes on
if (drumState == "play") { // only move notes while the game is playing
drumTimer++;
if (drumTimer % 40 == 0 && notesMade < 16) { // % gives the remainder, so this is true every 40th frame
notes.push({ lane: floor(random(4)), y: 50 }); // random(4) picks a lane from 0 to 3
notesMade++;
}
for (let i = notes.length - 1; i >= 0; i--) { // count backwards so removing a note doesn't skip one
notes[i].y += 3; // the note falls 3 pixels each frame
if (notes[i].y > 360) { // the note got past you
notes.splice(i, 1);
flash = "Miss";
flashTimer = 15;
}
}
if (hits >= 10) { // 10 hits wins the drum
drumState = "win";
learnWord(findItem("Drum"));
} else if (notesMade == 16 && notes.length == 0) { // all 16 notes are gone and you didn't get 10
drumState = "lose";
}
}
for (let n of notes) { // for each note in the array, draw it
fill("#f4c430");
rect(laneX[n.lane] + 2, n.y - 14, 40, 28, 4);
fill(0);
textSize(18);
text(laneKey[n.lane], laneX[n.lane] + 22, n.y);
}
if (flashTimer > 0) {
flashTimer--;
fill(255);
textSize(16);
text(flash, 476, 280);
}
drawTopBar("Punta! Hits " + hits + " / 10");
let drum = findItem("Drum");
if (drumState == "ready") drawPanel("Punta drumming!", "Arrow tiles fall down the four lanes. When a tile reaches the yellow line, press the matching ARROW KEY. Hit 10 to win a drum!",
"Start");
if (drumState == "win") drawPanel("You did it!", "The drummers cheer and give you a small drum. You learned: " + drum.word + " (" + drum.meaning + "), and a piece of Grandpa's message: " + drum.piece + " (" + drum.pieceEng + ")", "Back to the map");
if (drumState == "lose") drawPanel("So close!", "You hit " + hits + ". The drummers smile: one more time!", "Try again");
}
function hitNote(lane) { // checks if you pressed the right key at the right time
for (let i = 0; i < notes.length; i++) {
if (notes[i].lane == lane && abs(notes[i].y - 320) < 40) { // abs gives the distance to the yellow line, without a minus sign
notes.splice(i, 1); // remove the note you hit
hits++;
flash = "Nice!";
flashTimer = 15;
return; // stop after hitting one note
}
}
flash = "Too early!"; // the key worked, but no note was on the line in that lane
flashTimer = 15;
}
function resetStreet() { // gets the festival street ready
streetState = "ready";
dancers = [];
let rowY = [84, 140, 196, 252]; // the height of each row of dancers
let rowSpeed = [1.6, -2.2, 2.6, -1.8]; // negative speeds move left
for (let r = 0; r < 4; r++) {
for (let k = 0; k < 3; k++) {
dancers.push({ x: k * 210 + r * 60, y: rowY[r], speed: rowSpeed[r] }); // spread the dancers out across the row
}
}
player.x = 284; // you start at the bottom
player.y = 330;
topY = 20; // in the street you can walk the whole screen
bottomY = 330;
}
function drawStreet() { // the festival crossing game
background("#7f8c8d");
noStroke();
fill("#bdc3c7"); rect(0, 370, 600, 30); // sidewalk
fill("#7b4a2a"); rect(170, 40, 260, 40); // drum stage
drawBunting(170, 44, 430);
fill(255);
textAlign(CENTER, CENTER);
textSize(11);
text("DRUM STAGE", 300, 66);
if (streetState == "play") {
player.move();
for (let d of dancers) {
d.x += d.speed; // move the dancer
if (d.x > 600) d.x = -32; // wrap around to the other side
if (d.x < -32) d.x = 600;
if (abs(player.x - d.x) < 24 && abs(player.y - d.y) < 30) { // if you bump into a dancer, you go back to the start
player.x = 284;
player.y = 330;
bumpTimer = 60;
}
}
if (player.y < 54) { // you made it to the stage
streetState = "win";
learnWord(findItem("Baleadas"));
}
}
for (let d of dancers) drawDancer(d.x, d.y); // for each dancer, draw them
player.show();
if (bumpTimer > 0) {
bumpTimer--;
fill(0, 160);
rect(170, 330, 260, 26, 6);
fill(255);
text("Oops! You bumped a dancer. Back to the start.", 300, 343);
}
drawTopBar("La Ceiba festival");
let food = findItem("Baleadas");
if (streetState == "ready") drawPanel("Festival crossing!", "The street is full of jangunoo dancers. Use the ARROW KEYS to weave through the gaps and reach the drum stage at the top. Bump a dancer and you go back to the start.", "Start");
if (streetState == "win") drawPanel("You made it!", "The drummers hand you warm baleadas. You learned: " + food.word + " (" + food.meaning + "), and a piece of Grandpa's message: " +
food.piece + " (" + food.pieceEng + ")", "Back to the map");
}
// Mouse and keys
function mousePressed() { // runs once every time you click
if (showHistory) {
if (overBox(240, 304, 120, 32)) {
if (histories[scene].howTo && historyPage == 0) historyPage = 1;
else {
showHistory = false;
historyPage = 0;
}
}
return; // return stops the rest of mousePressed from running
}
if (scene == "drums" && drumState == "play") { // you can also click or tap the arrows at the bottom of each lane
for (let i = 0; i < 4; i++) {
if (overBox(laneX[i], 300, 44, 90)) hitNote(i);
}
}
if (translation != "" && !translated && overBox(490, 284, 96, 22)) { // the Translate button
translated = true;
return;
}
if (scene != "title" && scene != "end" && overBox(140, 6, 90, 28)) {
journalOpen = !journalOpen; // ! flips it, so the journal opens or closes
return;
}
if (scene == "title") {
if (overBox(150, 125, 130, 135)) { player.look = boyLook; goToScene("home"); }
if (overBox(320, 125, 130, 135)) { player.look = girlLook; goToScene("home"); }
} else if (scene == "map") {
for (let p of pins) { // click a place on the map to travel there
if (dist(mouseX, mouseY, p.x, p.y) < 16 && p.open && !p.done) goToScene(p.scene);
}
} else if (scene == "drums") {
if (overBox(220, 262, 160, 34)) {
if (drumState == "win") {
pins[0].done = true; // Roatán is done
pins[1].open = true; // Copán unlocks
goToScene("map");
} else {
resetDrums();
drumState = "play";
}
}
} else if (scene == "street") {
if (overBox(220, 262, 160, 34)) {
if (streetState == "win") {
pins[2].done = true; // La Ceiba is done
pins[3].open = true; // Masca, Omoa unlocks
goToScene("map");
} else streetState = "play";
}
} else if (scene == "grandpa") {
grandpaClick();
} else if (scene == "end") {
if (overBox(230, 340, 140, 36)) resetGame();
} else {
worldClick(); // everywhere else: people and items
}
}
function worldClick() { // clicking the sign, items and people
if (scene == "beach" && part == 0 && overBox(196, 146, 86, 70)) { // the 1797 sign shows the history again
showHistory = true;
return;
}
for (let it of items) {
if (it.scene == scene && it.part == part && !it.found && it.isClicked()) {
if (player.isNear(it.x, it.y)) player.pickUp(it);
else say("Walk closer to pick that up.", "");
return;
}
}
for (let p of people) {
if (p.scene == scene && p.part == part && p.isClicked()) {
if (!player.isNear(p.x + 16, p.y + 40)) say("Walk closer to talk to them.", ""); // too far away
else if (p.wants != "" && !p.done && player.has(p.wants)) player.give(p); // you have what they want, so give it
else p.talk(); // otherwise they just talk
return;
}
}
}
let questions = [ // Grandpa holds things up and you name them with words from your journal
{ line: G.ask1, act: "holds up a shell from the beach", answer: "Sand dollars" },
{ line: G.ask2, act: "holds up a coconut from the kitchen", answer: "Hudutu pot" },
{ line: G.ask3, act: "taps the drum on the porch", answer: "Drum" }
];
function askQuestion(start) { // shows Grandpa's next question
let q = questions[grandpaStep - 1]; // grandpaStep 1 is the first question, which is spot 0 in the array
say(start + "\"" + q.line.gar + "\" (" + q.act + ") Name it: click the Garifuna word in your journal.", q.line.eng);
}
function grandpaClick() { // each click moves the talk with Grandpa one step forward
let grandpa = findPerson("Grandpa");
if (grandpaStep == 0) { // step 0: walk up and click Grandpa
if (!grandpa.isClicked()) return;
if (!player.isNear(grandpa.x + 16, grandpa.y + 40)) {
say("Walk up to the porch first.", "");
return;
}
grandpaStep = 1; // move on to the first question
journalOpen = true;
askQuestion("Grandpa: \"" + G.welcome.gar + "\" ");
} else if (grandpaStep <= 3) { // steps 1 to 3: his three questions
for (let i = 0; i < words.length; i++) {
if (overBox(28, 80 + i * 18, 234, 17)) { // each word in the journal is 18 pixels lower than the last
if (words[i].name == questions[grandpaStep - 1].answer) { // you picked the right word
grandpaStep++;
if (grandpaStep <= 3) askQuestion("Grandpa smiles. "); // there's another question
else {
let gift = findItem("Grandpa's last word"); // after 3 right answers he gives you the last word
learnWord(gift);
say("Grandpa leans close: \"" + gift.word + "\" \"" + gift.piece + "\" * The last piece * (click to continue)",
"\"" + gift.word + "\" means " + gift.meaning + ". And the last piece of his message: \""
+ gift.pieceEng + "\"");
}
} else { // wrong word
askQuestion("Grandpa shakes his head gently. ");
}
}
}
} else if (grandpaStep == 4) { // step 4: now you understand his voice note
journalOpen = false;
say("You decoded Grandpa's voice note: \"" + voiceNote.eng + "\" (click to continue)", "");
grandpaStep = 5;
} else if (grandpaStep == 5) { // step 5: he tells you he's proud of you
say("Grandpa: \"" + grandpaHome.eng + "\"", "");
pins[3].done = true; // Masca, Omoa is done
grandpaStep = 99; // 99 means the talk is over and Continue shows up
} else if (grandpaStep == 99 && overBox(470, 356, 110, 26)) {
scene = "end";
}
}
function keyPressed() { // runs once each time you press a key
if (scene == "drums" && drumState == "play") { // in the drum game each arrow is one lane
if (keyCode == LEFT_ARROW || key == "ArrowLeft") hitNote(0); // checks both names so it works in every browser
if (keyCode == UP_ARROW || key == "ArrowUp") hitNote(1);
if (keyCode == DOWN_ARROW || key == "ArrowDown") hitNote(2);
if (keyCode == RIGHT_ARROW || key == "ArrowRight") hitNote(3);
}
return false; // keeps the arrow keys from scrolling the page
}
// Things on every screen
function drawTopBar(label) { // the bar at the top with your words, journal and bag
noStroke();
fill(20, 20, 30);
rect(0, 0, 600, 40);
fill("#f4c430"); rect(0, 37, 200, 3); // Garifuna flag colors
fill("#ffffff"); rect(200, 37, 200, 3);
fill("#111111"); rect(400, 37, 200, 3);
textAlign(LEFT, CENTER);
textSize(13);
fill("#f4c430");
text("Words " + words.length + "/12", 12, 20); // how many of the 12 words you have
fill("#8e44ad"); rect(140, 8, 22, 24, 3); // the journal button
fill(255);
textSize(11);
text("journal", 168, 20);
textAlign(CENTER, CENTER);
text(label, 345, 20);
text("bag", 455, 20);
for (let i = 0; i < 3; i++) { // 3 slots for your bag
fill(255, 40);
rect(474 + i * 40, 5, 30, 30, 4);
if (i < player.bag.length) drawIcon(player.bag[i].name, 489 + i * 40, 20); // draw an item only if that slot has one
}
}
function drawDialogue(x, y, w, h) { // the text box at the bottom
if (message == "") return; // nothing to show
noStroke();
fill(25, 25, 40, 235);
stroke("#f4c430");
strokeWeight(2);
rect(x, y, w, h, 6);
noStroke();
fill(255);
textAlign(LEFT, TOP);
textSize(12);
textLeading(15);
text(message, x + 12, y + 8, w - 24, h - 12);
if (translation == "") return; // plain English lines have no Translate button
if (translated) {
let lines = min(3, ceil((textWidth(message) + 40) / (w - 24))); // figures out how many lines the Garifuna takes up
fill("#9fd3ff"); // the English shows in blue under the Garifuna
text(translation, x + 12, y + 12 + lines * 15, w - 24, h - 12 - lines * 15);
} else {
drawButton("Translate", 490, 284, 96, 22);
}
}
function drawJournal() { // the journal shows your words on the left and Grandpa's message on the right
fill("#fdf6e3");
stroke("#8e44ad");
strokeWeight(3);
rect(20, 48, 560, 250, 8);
line(272, 58, 272, 288);
noStroke();
fill("#8e44ad");
textAlign(LEFT, CENTER);
textSize(13);
text("Words for Grandpa", 32, 64);
text("Grandpa's message", 284, 64);
textSize(11);
for (let i = 0; i < words.length; i++) { // left side: the words you learned
let y = 89 + i * 18; // each row is 18 pixels lower
fill("#2c3e50");
text(words[i].word, 34, y);
fill(120);
text(words[i].meaning, 140, y);
}
for (let i = 0; i < items.length; i++) { // right side: all 12 pieces of the message
let y = 89 + i * 18;
if (items[i].learned) { // show the piece only if you learned it
fill("#2c3e50");
text(items[i].piece, 286, y);
fill(120);
text(items[i].pieceEng, 430, y);
} else {
fill(170);
text("· · · · ·", 286, y);
}
}
}
function drawButton(label, x, y, w, h) { // a yellow button with words on it
fill("#f4c430");
if (overBox(x, y, w, h)) fill("#ffe066"); // lighter yellow when the mouse is over it
stroke(0);
strokeWeight(2);
rect(x, y, w, h, 8);
noStroke();
fill(0);
textAlign(CENTER, CENTER);
textSize(12);
text(label, x + w / 2, y + h / 2);
}
function drawPanel(title, body, buttonLabel) { // the pop-up box for the mini-games
fill(0, 120);
rect(0, 40, 600, 360);
fill(25, 25, 40);
stroke("#f4c430");
strokeWeight(3);
rect(110, 100, 380, 210, 10);
noStroke();
fill("#f4c430");
textAlign(CENTER, TOP);
textSize(18);
text(title, 300, 118);
fill(255);
textSize(12);
textLeading(16);
text(body, 134, 152, 332, 100);
drawButton(buttonLabel, 220, 262, 160, 34);
}
function overBox(x, y, w, h) { // true if the mouse is inside this box, used for every button
return mouseX > x && mouseX < x + w && mouseY > y && mouseY < y + h;
}
// Drawings
function drawCharacter(x, y, look, step) { // draws a person 32 wide and 64 tall, step is -1 when they're standing still
noStroke();
fill(0, 50);
ellipse(x + 16, y + 63, 28, 6); // shadow
fill(look.hairColor); // hair behind the head
if (look.hair == "afro") rect(x + 2, y - 4, 28, 22);
if (look.hair == "dreads") {
for (let i = 0; i < 7; i++) rect(x + 4 + i * 4, y + 4, 3, 20);
}
fill(look.skin);
rect(x + 8, y + 6, 16, 18); // head
fill(30);
rect(x + 11, y + 13, 3, 3); // eyes
rect(x + 18, y + 13, 3, 3);
fill(look.hairColor); // hair, head wrap or hat on top
if (look.hair == "wrap") rect(x + 6, y - 2, 20, 10);
else if (look.hair == "hat") { rect(x + 3, y + 3, 26, 4); rect(x + 8, y - 3, 16, 7); }
else rect(x + 8, y + 4, 16, 4);
fill(look.top);
rect(x + 6, y + 26, 20, 20); // body
rect(x + 2, y + 27, 4, 14); // arms
rect(x + 26, y + 27, 4, 14);
let l = 0; // l moves the legs to make walking steps
if (step == 0) l = -2;
if (step == 1) l = 2;
fill(look.bottom);
rect(x + 8 + l, y + 46, 7, 14); // legs
rect(x + 17 - l, y + 46, 7, 14);
fill(40);
rect(x + 7 + l, y + 60, 9, 4); // shoes
rect(x + 16 - l, y + 60, 9, 4);
}
function drawDancer(x, y) { // a jangunoo dancer with feathers, a white mask and ribbons
let colors = ["#e74c3c", "#f4c430", "#27ae60", "#3498db", "#8e44ad"];
for (let i = 0; i < 5; i++) {
fill(colors[i]);
rect(x + 6 + i * 4, y - 10, 3, 14);
}
drawCharacter(x, y, { skin: "#fdf5e6", hair: "short", hairColor: "#f4c430", top: "#ffffff", bottom:
"#5c3a1e" }, floor(frameCount / 10) % 2);
fill("#e74c3c"); rect(x + 6, y + 30, 20, 2);
fill("#3498db"); rect(x + 6, y + 36, 20, 2);
}
function drawIcon(name, x, y) { // a small drawing of each item
noStroke();
if (name == "Grandpa's voice note") { fill("#222"); rect(x - 7, y - 11, 14, 22, 2); fill("#4fc3f7");
rect(x - 5, y - 8, 10, 14); }
if (name == "Sand dollars") { fill("#f5ecd7"); circle(x - 3, y, 16); circle(x + 5, y + 3, 12); }
if (name == "Coco bread") { fill("#c68642"); ellipse(x, y + 2, 22, 14); fill("#e0a96d"); ellipse(x, y,
18, 10); }
if (name == "Drum") drawDrum(x - 7, y - 8);
if (name == "Jade stone") { fill("#2e8b57"); quad(x, y - 10, x + 10, y, x, y + 10, x - 10, y); }
if (name == "Cacao pod") { fill("#e6a817"); ellipse(x, y, 14, 22); }
if (name == "Sugar cane") { fill("#7cb342"); rect(x - 6, y - 11, 4, 22); rect(x + 1, y - 9, 4, 20); }
if (name == "Grandma's jewelry") { noFill(); stroke("#f4c430"); strokeWeight(2); ellipse(x, y - 2,
18, 14); noStroke(); fill("#e74c3c"); rect(x - 3, y + 4, 6, 6); }
if (name == "Macheteada") { fill("#d4a24c"); ellipse(x, y, 22, 16); }
if (name == "Hudutu pot") { fill("#2b2b2b"); rect(x - 10, y - 4, 20, 14, 3); fill("#444"); rect(x - 11, y
- 6, 22, 3); }
if (name == "Baleadas") { fill("#f3e0b5"); arc(x, y + 2, 24, 22, PI, TWO_PI); }
if (name == "Grandpa's last word") { fill("#e74c3c"); textSize(20); textAlign(CENTER,
CENTER); text("♥", x, y); }
}
function drawStars() { // little white dots in the night sky
fill(255);
for (let i = 0; i < 40; i++) rect((i * 137) % 600, (i * 71) % 220, 2, 2); // % keeps the stars inside the canvas
}
function drawSkyline() { // the New York buildings on the title screen
let heights = [110, 170, 90, 200, 140, 230, 120, 180, 100, 160, 210, 130];
for (let i = 0; i < 12; i++) {
fill("#151935");
rect(i * 52 - 10, 400 - heights[i], 50, heights[i]);
fill("#ffd966");
for (let wy = 410 - heights[i]; wy < 390; wy += 28) rect(i * 52 + 8, wy, 6, 7);
}
}
function drawWindowSkyline(x, y) { // little buildings with lit windows, seen from the bedroom
let heights = [30, 50, 26, 44, 36, 56]; // how tall each building is
for (let i = 0; i < 6; i++) {
fill("#151935");
rect(x + i * 20, y + 74 - heights[i], 18, heights[i]); // each building sits on the bottom of the window
fill("#ffd966");
for (let k = 0; k < 3; k++) {
if (6 + k * 10 < heights[i] - 6) rect(x + i * 20 + 4 + (k % 2) * 6, y + 74 - heights[i] + 6 + k * 10,
3, 3); // up to 3 lit windows that zigzag, only if they fit
}
}
}
function drawSea(y, h) { // the sea with waves that slide
noStroke();
fill("#1f8fc1");
rect(0, y, 600, h);
fill(255, 200);
for (let x = 0; x < 600; x += 40) rect((x + frameCount * 0.5) % 600, y + 10, 14, 3); // waves
}
function drawPalm(x, y) { // a palm tree
fill("#8d6e63");
rect(x + 4, y - 80, 8, 80); // trunk
fill("#2e7d32");
rect(x - 22, y - 84, 60, 8); // leaves
rect(x - 10, y - 92, 36, 8);
rect(x - 26, y - 76, 10, 8);
rect(x + 32, y - 76, 10, 8);
}
function drawBoat(x, y) { // a boat
fill("#a0522d");
quad(x, y, x + 90, y, x + 78, y + 16, x + 12, y + 16);
fill("#5d4037");
rect(x + 44, y - 40, 3, 40);
}
function drawHouse(x, c) { // a house with a roof and a door
fill(c);
rect(x, 80, 70, 56);
fill("#6d4c41");
triangle(x - 6, 82, x + 35, 52, x + 76, 82); // roof
fill("#5d4037");
rect(x + 26, 106, 18, 30); // door
}
function drawStela(x, y) { // a carved Maya stone
fill("#9e9e9e");
rect(x, y - 70, 34, 80);
fill("#5e5e5e");
rect(x + 8, y - 56, 18, 4);
rect(x + 8, y - 40, 18, 4);
rect(x + 8, y - 24, 18, 4);
}
function drawDrum(x, y) { // a small drum
fill("#8d5524");
rect(x, y, 14, 22);
fill("#f5e6c8");
rect(x - 2, y - 4, 18, 5);
}
function drawBunting(x1, y, x2) { // little flags in the Garifuna colors
let colors = ["#f4c430", "#ffffff", "#111111"];
for (let i = 0; x1 + i * 20 < x2; i++) {
fill(colors[i % 3]); // % 3 repeats yellow, white, black
let tx = x1 + i * 20;
triangle(tx + 2, y, tx + 16, y, tx + 9, y + 12);
}
}