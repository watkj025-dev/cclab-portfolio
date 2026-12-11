// Garifuna Talking Mouth a self-portrait it speaks al the languages involved in my life
// I am Garifuna, but Garifuna is a dying language, and like a lot of people in my generation I never
// learned it growing up. I'm learning it now to connect with my grandparents and my roots.
// This mouth is visualizing the data of the words ive been learning from my Garifuna Dictionary my mother gave me
// I thought it was interesting the difference in facial and mouth expression when switching from English and Garifuna
//Garifuna felt very rounded and English felt sharp and it provided some insight on how learning a new language is not just about workds
//but also muscle memory that is naturally embedded in out speech
//Here a mouth says each
// word three times: in Garifuna, then English, then Spanish. I broke every pronunciation into small
// sounds and gave each one its own mouth shape, so you can see the same idea move the mouth differently.
// The lips change color with the language (Garifuna red, English berry, Spanish brown burgundy), while
// the face stays a steady blend of the Garifuna gold and the Spanish red.
// Controls: click replays the word, left and right arrows change words, 1 2 3 pick one language and 0
// plays all three, space turns autoplay on or off, up and down change the speed, and r opens my reflection.
//press r for reflection
//these are all the colors involved
const colors = {
skin: "#8b5a3c", // my base skin tone ofc it has to be brown because yes
light: "#f6efe6", // this is how i differentiate letters/vowels that have been spoken
accent: "#f0826e", // this is whats being spoken currently
faded: "rgba(246, 239, 230, 0.31)",
dim: "rgba(246, 239, 230, 0.67)", // syllables that aren't being spoken
dot: "rgba(246, 239, 230, 0.35)", // the little dots I put between syllables
upperLip: "#6b242d",
lowerLip: "#86333e",
corner: "#64232d",
inside: "#1d070c",//inside of the mouth
tongue: "#b94a52",// the tongue
upperTeeth: "#ebe4d5", // teeth top row
lowerTeeth: "#e0d8c7", // teeth bottom row
};
const fontName = "Outfit, Helvetica, Arial, sans-serif";
//basically just setting the parameters for the movement of the mouth and the spacing of the letter
const letterSpacing = 0.14;
const lipTintAmount = 0.65;
const upperShare = 0.36;
const pointCount = 64;
const teethCount = 8;
const pauseBefore = 22;
const pauseAfter = 60;
const framesPerBeat = 9; // how many frames one beat of sound lasts, had to slow this down so the words are easier to understand
//& differntiate between languages
const panelMargin = 70;
const reflectionSize = 20;
const languages = [
{ name: "Garifuna", color: "#e9a23b", lipColor: "#c8283c" },
{ name: "English", color: "#4a8fd9", lipColor: "#8e2a6b" },
{ name: "Spanish", color: "#d9644a", lipColor: "#8c4533" },
];
// Part 2: my word list
// Each row is a Garifuna word, how to say it, English word, how to say it, Spanish word, how to say it.
// A syllable written with two or more capital letters is stressed, so the mouth holds it longer and opens wider.
//I used an LLM to help create the variables of the words because after a while it got very repetitve and tedious
//the list of words are words that are essential for life like mother and father and words involving nature
const wordData = [
["Nuguchu", "Noo-goo-choo", "Mother/Mom", "MUH-ther", "Madre", "MAH-dreh"],
["Nuguchi", "Noo-goo-chee", "Father", "FAH-ther", "Padre", "PAH-dreh"],
["Naguthu", "NAH-goo-too", "Grandmother/Grandma", "GRAND-muh-ther", "Abuela", "ah- BWEH-lah"],
["Naruguti", "NAH-roo-goo-tee", "Grandfather/Grandpa", "GRAND-fah-ther", "Abuelo", "ah- BWEH-loh"],
["Iduheñu", "Idu-he-nyu", "Family", "FAM-uh-lee", "Familia", "fah-MEE-lee-ah"],
["Híñaru", "HEE-nyah-roo", "Woman", "WUUM-un|WOO-muhn", "Mujer", "moo-HEHR"],
["Luma", "LOO-mah", "Person", "PER-sun|PUHR-suhn", "Persona", "pehr-SOH-nah"],
["Lúmara", "LOO-mah-rah", "People", "PEE-pul|PEE-puhl", "Gente", "HEHN-teh"],
["Echuni", "eh-CHOO-nee", "Tradition", "truh-DISH-un|truh-DISH-uhn", "Tradición", "trah-dee- see-OHN"],
["Dügü", "DOO-goo", "Water", "WAW-ter|WAH-ter", "Agua", "AH-gwah"],
["Eidugü", "ay-DOO-goo", "River", "RIV-er", "Río", "REE-oh"],
["Eidagü", "ay-DAH-goo", "Ocean", "OH-shun|OH-shuhn", "Océano", "oh-SEH-ah-noh"],
["Búi", "BOO-ee", "Fire", "FY-er|FAI-er", "Fuego", "FWEH-goh"],
["Fúgu", "FOO-goo", "Smoke", "SMOKE|SMOHK", "Humo", "OO-moh"],
["Dumada", "doo-MAH-dah", "Moon", "MOON", "Luna", "LOO-nah"],
["Lúru", "LOO-roo", "Star", "STAR|STAHR", "Estrella", "ehs-TREH-yah"],
["Weyu", "WAY-oo", "Day/Sun", "DAY", "Día", "DEE-ah"],
["Búngiu", "BOON-gee-oo", "Night", "NITE|NAIT", "Noche", "NOH-cheh"],
["Múru", "MOO-roo", "Earth", "URTH|UHRTH", "Tierra", "tee-EH-rah"],
["Arabu", "AH-Rah-Boo", "Mountain", "MOWN-tun|MOWN-tuhn", "Montaña", "mohn-TAH- nyah"],
["Dabiyara", "DAH-bee-Yah-Rah", "Forest", "FOR-ist|FOH-rehst", "Bosque", "BOHS-keh"],
["Huya", "HOO-yah", "Rain", "RAIN|RAYN", "Lluvia", "YOO-bee-ah"],
["Júru", "HOO-roo", "Wind", "WIND", "Viento", "bee-EHN-toh"],
["Fúru", "FOO-roo", "Flower", "FLOW-er", "Flor", "FLOHR"],
["Fúwa", "FOO-wah", "Leaf", "LEAF|LEEF", "Hoja", "OH-hah"],
["Ísla", "EES-lah", "Island", "EYE-lund|AI-luhnd", "Isla", "EES-lah"],
["éigini", "AY-gee-nee", "Food", "FOOD", "Comida", "koh-MEE-dah"],
["Ámürü", "AH-moo-roo", "Drink", "DRINK", "Bebida", "beh-BEE-dah"],
["Hari", "HAH-ree", "Rice", "RICE|RAIS", "Arroz", "ah-ROHS"],
["Pán", "PAHN", "Bread", "BRED|BREHD", "Pan", "PAHN"],
["Durmí", "door-MEE", "Sleep", "SLEEP", "Dormir", "dohr-MEER"],
["Ereba", "eh-REH-bah", "Cassava bread", "kuh-SAH-vuh-BRED|kuh-SAH-vuh-BREHD", "Pan de yuca", "PAHN-deh-YOO-kah"],
["Hudutu", "hoo-DOO-too", "Fish & plantain soup", "FISH-and-PLAN-tin-SOOP|FISH-and- PLAN-tuhn-SOOP", "Sopa de pescado", "SOH-pah-deh-pehs-KAH-doh"],
["Buiti", "BWEE-tee", "Good", "GUD|GUHD", "Bueno", "BWEH-noh"],
["Féli", "FEH-lee", "Happy", "HAP-ee|HAH-pee", "Feliz", "feh-LEES"],
["Dumari", "doo-MAH-ree", "Sweet", "SWEET", "Dulce", "DOOL-seh"],
["Inebeséi", "ee-neh-beh-SAY", "Respect", "ri-SPEKT|ree-SPEHKT", "Respeto", "rehs-PEH- toh"],
["Dólor", "DOH-lor", "Pain", "PAIN|PAYN", "Dolor", "doh-LOHR"],
["Frío", "FREE-oh", "Cold", "COLD|KOHLD", "Frío", "FREE-oh"],
["Kálido", "KAH-lee-doh", "Warm", "WARM|WOHRM", "Cálido", "KAH-lee-doh"],
["Ása", "AH-sah", "Dance", "DANS", "Baile", "BAI-leh"],
["Ígari", "EE-gah-ree", "Song", "SONG|SOHNG", "Canción", "kahn-see-OHN"],
["Jugá", "hoo-GAH", "Play", "PLAY", "Jugar", "hoo-GAHR"],
["Ganá", "gah-NAH", "Win", "WIN", "Ganar", "gah-NAHR"],
["Aban", "ah-BAHN", "One", "WUN|WUHN", "Uno", "OO-noh"],
["Biama", "bee-AH-mah", "Two", "TOO", "Dos", "DOHS"],
["Ürüwa", "oo-ROO-wah", "Three", "THREE", "Tres", "TREHS"],
["Gádürü", "GAH-doo-roo", "Four", "FOUR|FOHR", "Cuatro", "KWAH-troh"],
["Sédü", "SEH-doo", "Five", "FIVE|FAIV", "Cinco", "SEEN-koh"],
["Garínagu", "gah-REE-nah-goo", "Garifuna people", "gah-ree-FOO-nah-PEE-pul|gah-ree- FOO-nah-PEE-puhl", "Pueblo garífuna", "PWEH-bloh-gah-REE-foo-nah"], // check
["Buiti binafi", "BWEE-tee-bee-NAH-fee", "Good morning", "GUD-MOR-ning|GUHD-MOHR- neeng", "Buenos días", "BWEH-nohs-DEE-ahs"], // check
];
// this is the mouth shape section
const mouthParts = ["jawOpen", "lipSpread", "lipRound", "tongueRaise", "teethShow",
"lipOnTeeth"]; // six numbers from 0 to 1 describe every shape
function makeShape(numbers, isVowel) { // writing six names for every sound took too many lines, so did a short list instead
let shape = { beats: 1, isVowel: isVowel }; // beats is how long the sound is held, isVowel says vowel or consonant
if (numbers.length > 6) shape.beats = numbers[6];// if I add a seventh number, it becomes the length of the sound
for (let i = 0; i < mouthParts.length; i++) shape[mouthParts[i]] = numbers[i];// I labeled each number with its mouth part name
return shape;
}
const restingMouth = makeShape([0.03, 0.55, 0, 0, 0.3, 0], false);
const shapes = { //this is what actaully makes the mouth move in different orientations
ah: makeShape([0.85, 0.62, 0, 0.05, 0.65, 0], true),// wide open jaw
ee: makeShape([0.22, 1.0, 0, 0.4, 1.0, 0], true),// a big smile with the teeth showing
eh: makeShape([0.5, 0.82, 0, 0.2, 0.85, 0], true), // halfway between ah and ee
oh: makeShape([0.58, 0.4, 0.8, 0, 0.25, 0], true),// rounded lips with the jaw open
oo: makeShape([0.3, 0.18, 1.0, 0, 0.1, 0], true),// lips pushed into a small circle
uh: makeShape([0.45, 0.55, 0.1, 0.05, 0.5, 0], true),
b: makeShape([0, 0.5, 0.1, 0, 0, 0, 0.45], false), // b, p and m all press the lips shut
f: makeShape([0.14, 0.72, 0, 0, 1, 1, 0.5], false),// f and v tuck the bottom lip under the top teeth
t: makeShape([0.22, 0.75, 0, 1, 1, 0, 0.45], false), // t, d, n and l lift the tongue behind the teeth
s: makeShape([0.1, 0.9, 0, 0.6, 1, 0, 0.5], false),// s and z bring the teeth close & widen the lips
r: makeShape([0.25, 0.55, 0.35, 0.7, 0.6, 0, 0.4], false), // a slightly rounded r
k: makeShape([0.4, 0.65, 0, 0.1, 0.6, 0, 0.45], false),// k and g
h: makeShape([0.38, 0.65, 0, 0, 0.6, 0, 0.4], false),// an open h
ch: makeShape([0.2, 0.45, 0.6, 0.5, 1, 0, 0.55], false),// lips pushed forward a little
ny: makeShape([0.2, 0.9, 0, 0.9, 1, 0, 0.6], false),// the sound of the ñ
ng: makeShape([0.35, 0.65, 0, 0.1, 0.5, 0, 0.5], false),
th: makeShape([0.2, 0.8, 0, 0.8, 1, 0, 0.5], false),// tongue up near the teeth
y: makeShape([0.22, 0.95, 0, 0.4, 1, 0, 0.4], false), // basically an "ee"
w: makeShape([0.25, 0.22, 1, 0, 0.1, 0, 0.4], false),// basically an "oo"
};
const aliases = { a: "ah", e: "eh", i: "ee", o: "oh", u: "oo", uu: "oo", p: "b", m: "b", v: "f", d: "t",// letters that look the same on a mouth
n: "t", l: "t", z: "s", x: "s", c: "k", g: "k", q: "k", j: "h", sh: "ch" }; //this uses the shape of other letters to emulate other letters
const glides = { ay: ["eh", "ee"], ey: ["eh", "ee"], ow: ["ah", "oo"], ai: ["ah", "ee"] };
const soundPattern = /ah|ee|eh|oh|oo|uu|uh|ay|ey|ow|ai|ch|sh|ny|ng|th|[a-z]/g;
// the variables that change while the sketch runs
let wordList = []; // every word set up for all three languages
let playPos = 0;
let phase = 0;
let focus = 0;
let currentLang = 0;
let currentWord;
let soundSteps = [];
let wordStartFrame = 0;
let speakingEndFrame = 0;
let totalFrames = 0;
let currentSyllable = -1;
let mouth = {};
let skinBackground;
let autoPlay = true;
let speakSpeed = 1;
let reflectionLines = [];
let reflectionLayout = [];
let showReflection = false;
let reflectionScroll = 0;
let reflectionHeight = 0;
//setting up and getting each word ready
async function setup() {
try {
reflectionLines = await loadStrings("reflection_1.txt");
} catch (error) {
reflectionLines = ["# Reflection", "The file reflection_1.txt could not be loaded. Make sure it is in the same folder as the sketch."];
}
createCanvas(900, 800);
let fontLink = document.createElement("link"); //I added a Google Fonts link to the page like a website would
fontLink.rel = "stylesheet";
fontLink.href = "https://fonts.googleapis.com/css2? family=Outfit:wght@400;600;700;800&display=swap";
document.head.appendChild(fontLink);
document.fonts.load("700 40px Outfit");
textFont(fontName);
for (let row of wordData) wordList.push(makeWord(row)); // every row of my word list becomes a word object
for (let part of mouthParts) mouth[part] = restingMouth[part];
makeSkinBackground();
startWord(0, 0); // starts the first word, in the first language
}
function makeWord(row) {
let word = { texts: [row[0], row[2].split("/")[0], row[4]], englishFull: row[2], shown: [], sounded:
[] };
let guides = [row[1], row[3], row[5]];
for (let guide of guides) {
let halves = guide.split("|");
word.shown.push(halves[0].split("-"));// what you read on screen cut into syllables
word.sounded.push(halves[halves.length - 1].split("-")); // what the mouth follows
}
return word;
}
function makeSkinBackground() {
skinBackground = createGraphics(width, height);
skinBackground.pixelDensity(1);
skinBackground.noStroke();
let lightSkin = lerpColor(color(colors.skin), color(255), 0.14);
let darkSkin = lerpColor(color(colors.skin), color(0), 0.6);
for (let size = 1400; size > 0; size -= 10) {
skinBackground.fill(lerpColor(lightSkin, darkSkin, size / 1400));
skinBackground.ellipse(width / 2, height / 2, size, size);
}
}
function activePhases() { // this activates which languages to play for each word
if (focus === 0) return [0, 1, 2];
return [focus - 1];
}
function startWord(newPos, newPhase) { // starts one word in one language
playPos = (newPos + wordList.length) % wordList.length; // adding the length first lets me wrap from the first word back to the last
phase = newPhase;
currentLang = activePhases()[phase];
currentWord = wordList[playPos];
soundSteps = makeSoundSteps(currentWord.sounded[currentLang]); // turns the pronunciation into a list of mouth shapes
let frame = pauseBefore;
for (let step of soundSteps) { // I give every sound a start frame and a length
step.startFrame = frame;
step.lengthFrames = max(3, round(step.beats * framesPerBeat / speakSpeed));
frame += step.lengthFrames;
}
speakingEndFrame = frame;
totalFrames = frame + pauseAfter;
wordStartFrame = frameCount;
}
function nextStep() {
if (phase + 1 < activePhases().length) startWord(playPos, phase + 1); // the next language if there's one left
else startWord(playPos + 1, 0);// otherwise the first language of the next word
}
function makeSoundSteps(syllables) {// turns a guide into mouth shapes so for example Madre becomes m, ah, d, r, eh
let steps = [];
for (let s = 0; s < syllables.length; s++) { // I work through one syllable at a time
let capitals = 0;
for (let letter of syllables[s]) {
if (letter >= "A" && letter <= "Z") capitals++; // I counted the capital letters in this syllable
}
let stressed = capitals >= 2;// two or more capitals means this is the stressed syllable
let letters = syllables[s].toLowerCase().replace(/[^a-z]/g, "");
let sounds = letters.match(soundPattern);// my pattern chops the letters into sounds, so "choo" becomes ch and oo
if (sounds === null) sounds = []; // if nothing matched, I use an empty list so the loop just skips it
for (let sound of sounds) {
for (let shape of findShapes(sound)) {
let step = { beats: shape.beats, isVowel: shape.isVowel, syllableNumber: s }; // a fresh copy, so my shape table never changes
for (let part of mouthParts) step[part] = shape[part];
if (shape.isVowel && stressed) { // stressed vowels are held longer and open the jaw wider, like saying it louder
step.beats = 1.5;
step.jawOpen = min(1, step.jawOpen * 1.12);
} else if (shape.isVowel) {
step.beats = 0.85; // unstressed vowels are a little quicker
}
steps.push(step); // each step remembers its syllable so that syllable can light up
}
}
}
return steps;
}
function findShapes(sound) { // looks up the shape (or shapes) for one sound and gives back a list
if (glides[sound]) return findShapes(glides[sound][0]).concat(findShapes(glides[sound][1])); // a glide gives two shapes joined together
let name = sound;
if (aliases[sound]) name = aliases[sound]; // letters that share a shape get swapped to the shared name, like p to b
if (shapes[name]) return [shapes[name]]; // most sounds give one shape
return []; // a sound I don't have gives an empty list and gets skipped
}
// Part 6: moving and drawing everything
function draw() { // runs about 60 times a second, and each run is one frame
image(skinBackground, 0, 0); // the skin I painted in setup()
let wash = lerpColor(color(languages[0].color), color(languages[2].color), 0.5); // half Garifuna gold, half Spanish red
wash.setAlpha(46); // mostly see-through, so it warms the skin without hiding it
noStroke();
fill(wash);
rect(0, 0, width, height);
updateMouth();
drawMouth();
drawWord();
drawLabels();
if (showReflection) drawReflection(); // the reflection covers everything else when it's open
if (autoPlay && !showReflection && frameCount - wordStartFrame > totalFrames)
nextStep(); // once the word is done, I move on
}
function updateMouth() { // moves the mouth a little closer to the shape it should have right now
let framesIn = frameCount - wordStartFrame; // how many frames since this word started
let goal = {};
for (let part of mouthParts) goal[part] = restingMouth[part]; // the goal starts as the relaxed mouth
currentSyllable = -1;
for (let i = 0; i < soundSteps.length; i++) { // I look for the sound happening right now
let step = soundSteps[i];
if (framesIn >= step.startFrame && framesIn < step.startFrame + step.lengthFrames) {
let progress = (framesIn - step.startFrame) / step.lengthFrames; // 0 at the start of this sound, 1 at the end
let lookAhead = constrain((progress - 0.55) / 0.45, 0, 1) * 0.5; // past the halfway point, I drift toward the next sound early
let next = soundSteps[i + 1];
for (let part of mouthParts) {
if (next) goal[part] = lerp(step[part], next[part], lookAhead); // blend toward the next sound, like a real mouth getting ready
else goal[part] = step[part]; // the last sound has nothing after it
}
currentSyllable = step.syllableNumber;
break; // I found the sound, so I stop looking
}
}
for (let part of mouthParts) { // each frame the mouth covers only part of the distance, so it moves smoothly
let ease = 0.26; // the lips and tongue move 26% of the way each frame
if (part === "jawOpen") ease = 0.34; // the jaw moves a bit faster because that looked more natural
mouth[part] += (goal[part] - mouth[part]) * ease;
}
if (goal.jawOpen > 0.05) { // while it's talking, noise() adds a tiny gentle wobble to the jaw
mouth.jawOpen = max(0, mouth.jawOpen + (noise(frameCount * 0.04) - 0.5) * 0.012); // so it doesn't look stiff or robotic
}
}
function drawMouth() { // I paint the mouth back to front, like stacking sheets of paper
let halfWidth = lerp(125, 285, mouth.lipSpread) * (1 - 0.18 * mouth.lipRound); // half the mouth width: grows when spread, shrinks when round
let openHeight = mouth.jawOpen * 215; // how far apart the lips are
let centerX = width / 2;
let centerY = 428 + openHeight * 0.12; // the mouth sinks a little as the jaw opens, like a real jaw
let openShape = lerp(1.2, 0.55, mouth.lipRound); // the opening is an oval when spread and closer to a circle when round
let upperThickness = lerp(64, 46, mouth.lipSpread) + mouth.lipRound * 18; // lips get thinner when stretched, fuller when pursed
let lowerThickness = lerp(90, 66, mouth.lipSpread) + mouth.lipRound * 22; // the bottom lip is fuller than the top
function upperEdgeY(t) { return centerY - openHeight * upperShare * pow(max(0, 1 - t * t),
openShape); } // inside edge of the top lip
function lowerEdgeY(t) { return centerY + openHeight * (1 - upperShare) * pow(max(0, 1 - t * t),
openShape); } // t goes from -1 (left) to 1 (right)
let innerUpper = [], innerLower = [], outerUpper = [], outerLower = []; // four curves: the inner and outer edge of each lip
for (let i = 0; i <= pointCount; i++) { // I build them out of lots of points from the left corner to the right
let t = map(i, 0, pointCount, -1, 1);
let x = centerX + t * halfWidth;
let fade = max(0, 1 - t * t); // this makes the lips thinner toward the corners
let cupidsBow = (15 * exp(-sq(t / 0.11)) - 10 * exp(-sq((abs(t) - 0.28) / 0.15))) * (1 -
mouth.lipRound * 0.7); // the dip in the top lip with a peak on each side
let upperThick = upperThickness * pow(fade, 0.42);
innerUpper.push({ x: x, y: upperEdgeY(t) });
innerLower.push({ x: x, y: lowerEdgeY(t) });
outerUpper.push({ x: x, y: upperEdgeY(t) - upperThick + cupidsBow * (upperThick /
upperThickness) });
outerLower.push({ x: x, y: lowerEdgeY(t) + lowerThickness * pow(fade, 0.4) });
}
let middle = pointCount / 2;
noFill(); // soft shading on the face to add depth
strokeCap(ROUND);
for (let side = -1; side <= 1; side += 2) { // side is -1 for the left and 1 for the right
stroke(0, 26);
strokeWeight(16);
bezier(centerX + side * (halfWidth + 110), centerY - 210, centerX + side * (halfWidth + 40),
centerY - 120, // the fold from the nose
centerX + side * (halfWidth + 30), centerY - 40, centerX + side * (halfWidth + 12), centerY
+ 4); // down to the mouth corner
let peakIndex = round(pointCount * 0.635); // where the cupid's bow peaks on the right
if (side < 0) peakIndex = round(pointCount * 0.365); // and on the left
let peak = outerUpper[peakIndex];
strokeWeight(14);
line(centerX + side * 34, centerY - 230, peak.x, peak.y - 6); // the ridge from the nose down to the peak of the lip
}
stroke(255, 15); // a soft highlight down the groove above the lip
strokeWeight(30);
line(centerX, centerY - 230, centerX, outerUpper[middle].y - 8);
noStroke();
fill(0, 38); // a shadow under the bottom lip
ellipse(centerX, outerLower[middle].y + 28, halfWidth * 1.1, 40);
fill(tintLip(colors.lowerLip)); // the bottom lip goes first
drawBand(innerLower, outerLower);
fill(colors.inside); // then the dark inside between the two lips
drawBand(innerUpper, innerLower);
let tongueHeight = openHeight * 0.9 + 70; // the tongue is a rounded dome
let tongueTop = lerp(lowerEdgeY(0) - 8, upperEdgeY(0) + 26, mouth.tongueRaise); // tongueRaise decides how high it sits
let tongueHalfWidth = halfWidth * lerp(0.78, 0.5, mouth.lipRound); // it narrows when the lips round
let tongueTops = [], tongueBottoms = [];
for (let i = 0; i <= pointCount; i++) {
let fromCenter = innerUpper[i].x - centerX;
if (abs(fromCenter) <= tongueHalfWidth) { // I only use the points that fall within the tongue's width
let dome = 1 - sqrt(1 - sq(fromCenter / tongueHalfWidth)); // 0 in the middle, rising toward the sides, which makes the dome
let topY = tongueTop + (tongueHeight / 2) * dome;
tongueTops.push({ x: innerUpper[i].x, y: constrain(topY, innerUpper[i].y,
innerLower[i].y) }); // kept between the lips so it never pokes out
tongueBottoms.push(innerLower[i]);
}
}
fill(colors.tongue);
drawBand(tongueTops, tongueBottoms);
let grooveStart = max(tongueTop + 8, upperEdgeY(0));
let grooveEnd = min(tongueTop + max(30, openHeight * 0.5), lowerEdgeY(0) - 2);
if (grooveEnd > grooveStart) { // the faint line down the middle of the tongue, only if there's room
stroke(80, 10, 20, 128);
strokeWeight(3);
line(centerX, grooveStart, centerX, grooveEnd);
}
let toothWidth = (halfWidth * 1.6) / teethCount; // the teeth fill the middle 80% of the mouth
let upperToothHeight = lerp(24, 64, mouth.teethShow);
let lowerToothHeight = lerp(14, 40, mouth.teethShow) * constrain((mouth.jawOpen - 0.1) * 4, 0,
1); // bottom teeth only fade in as the jaw opens
let halfway = (teethCount - 1) / 2;
stroke(120, 100, 80, 90);
strokeWeight(1.5);
for (let i = 0; i < teethCount; i++) { // two rows of rounded rectangles
let t = toothPosition(i);
let toothX = centerX + t * halfWidth - toothWidth / 2 + 1;
let outerness = abs(i - halfway) / halfway; // 0 for the middle teeth, 1 for the side teeth
let topEdge = upperEdgeY(t);
let bottomEdge = lowerEdgeY(t);
let upperBottom = min(topEdge + 4 + upperToothHeight * (1 - 0.2 * outerness),
bottomEdge); // side teeth are a little shorter
if (upperBottom > topEdge) {
fill(colors.upperTeeth);
rect(toothX, topEdge, toothWidth - 2, upperBottom - topEdge, 0, 0, 16, 16); // rounded only on the bottom corners
}
let lowerTop = max(bottomEdge - lowerToothHeight * (1 - 0.15 * outerness), topEdge);
if (lowerToothHeight > 2 && bottomEdge > lowerTop) {
fill(colors.lowerTeeth);
rect(toothX, lowerTop, toothWidth - 2, bottomEdge - lowerTop, 14, 14, 0, 0); // rounded only on the top corners
}
}
if (mouth.lipOnTeeth > 0.04) { // for f and v, a second set of top teeth reaches down onto the bottom lip
let strength = constrain(mouth.lipOnTeeth, 0, 1) * 255; // the stronger lipOnTeeth is, the more solid they look
fill(235, 228, 213, strength);
stroke(120, 100, 80, strength * 0.35);
for (let i = 0; i < teethCount; i++) {
let t = toothPosition(i);
let toothTop = upperEdgeY(t) + 2;
rect(centerX + t * halfWidth - toothWidth / 2 + 1, toothTop, toothWidth - 2, max(10,
lowerEdgeY(t) + 18 - toothTop), 0, 0, 14, 14);
}
}
noStroke();
fill(tintLip(colors.upperLip)); // the top lip goes last so it covers the tops of the teeth
drawBand(outerUpper, innerUpper);
noFill();
stroke(25, 4, 8, 128); // soft outlines on the outside edges
strokeWeight(2);
drawOutline(outerUpper);
drawOutline(outerLower);
stroke(25, 4, 8, 217); // darker outlines on the inside edges
strokeWeight(3);
drawOutline(innerUpper);
drawOutline(innerLower);
noStroke();
fill(tintLip(colors.corner)); // and the small dark corners of the mouth
ellipse(centerX - halfWidth, centerY, 18, 16);
ellipse(centerX + halfWidth, centerY, 18, 16);
}
function tintLip(baseColor) { // blends a lip color with the color of the language being spoken
return lerpColor(color(baseColor), color(languages[currentLang].lipColor), lipTintAmount);
}
function toothPosition(i) { // where tooth number i sits across the mouth, from -0.8 to 0.8
return lerp(-0.8, 0.8, (i + 0.5) / teethCount); // both sets of teeth use this so they always line up
}
function drawBand(firstEdge, secondEdge) { // fills the area between two lines of points, like coloring in a ribbon
beginShape();
for (let p of firstEdge) vertex(p.x, p.y); // along the first line from left to right
for (let i = secondEdge.length - 1; i >= 0; i--) vertex(secondEdge[i].x, secondEdge[i].y); // then back along the second, right to left
endShape(CLOSE);
}
function drawOutline(points) { // draws a line through every point in a list
beginShape();
for (let p of points) vertex(p.x, p.y);
endShape();
}
function boldText(size, alignment) { // I was repeating these five lines every time I set up bold text
textFont(fontName);
textStyle(BOLD);
textAlign(alignment, BASELINE);
textSize(size);
noStroke();
}
function shadowText(message, x, y, textColor) { // draws the text twice so it's easy to read against the skin
fill(0, 110);
text(message, x + 2, y + 3); // first a dark copy nudged down and right, as a shadow
fill(textColor);
text(message, x, y); // then the real color on top
}
function drawWord() { // the big word and its pronunciation guide, lighting up as it's spoken
let spokenWord = currentWord.texts[currentLang];
let syllables = currentWord.shown[currentLang];
let progress = constrain((frameCount - wordStartFrame - pauseBefore) / max(1,
speakingEndFrame - pauseBefore), 0, 1); // 0 to 1 across the speaking
push();
let wordSize = 104;
boldText(wordSize, LEFT);
while (textWidth(spokenWord) + wordSize * letterSpacing * (spokenWord.length - 1) > width -
100 && wordSize > 30) { // long words shrink until they fit
wordSize -= 4;
textSize(wordSize);
}
let letters = spokenWord.split(""); // single letters so each one can get its own color
let gap = wordSize * letterSpacing;
let wordWidth = -gap; // I measure the whole word first so I can center it
for (let letter of letters) wordWidth += textWidth(letter) + gap;
let x = width / 2 - wordWidth / 2;
let lettersSpoken = progress * letters.length; // how many letters have been spoken, with a decimal like 2.4
for (let i = 0; i < letters.length; i++) {
if (i + 1 <= lettersSpoken) shadowText(letters[i], x, 124, colors.light); // already spoken: white
else if (i < lettersSpoken) shadowText(letters[i], x, 124, colors.accent); // being spoken right now: coral
else {
fill(colors.faded); // still to come: faded, with no shadow
text(letters[i], x, 124);
}
x += textWidth(letters[i]) + gap;
}
let guideSize = 38; // the guide starts one step bigger because the loop shrinks it before measuring
let dotGap = 30;
let guideWidth = width;
while (guideWidth > width - 60 && guideSize > 18) { // I keep shrinking the text and the dot spacing until the guide fits
guideSize -= 2;
dotGap = max(14, dotGap - 2);
textSize(guideSize);
guideWidth = dotGap * (syllables.length - 1);
for (let syllable of syllables) guideWidth += textWidth(syllable);
}
let guideX = width / 2 - guideWidth / 2;
for (let i = 0; i < syllables.length; i++) {
let syllableColor = colors.dim;
if (i === currentSyllable) syllableColor = colors.accent; // the syllable being spoken glows coral
shadowText(syllables[i], guideX, 178, syllableColor);
guideX += textWidth(syllables[i]);
if (i < syllables.length - 1) { // a dot between syllables, but not after the last one
fill(colors.dot);
text("·", guideX + dotGap / 2 - 5, 178);
guideX += dotGap;
}
}
pop();
}
function drawLabels() { // the language name at the top and the comparison word at the bottom
push();
boldText(17, CENTER);
shadowText(languages[currentLang].name.toUpperCase(), width / 2, 30, colors.light);
if (currentLang === 0) { // during Garifuna, the English meaning shows big
textSize(46);
shadowText(currentWord.englishFull, width / 2, height - 60, colors.light);
} else { // during English and Spanish, the Garifuna word shows smaller and dimmer
textSize(32);
shadowText(currentWord.texts[0], width / 2, height - 60, colors.dim);
}
pop();
}
function layoutReflection() {
reflectionLayout = [];
reflectionHeight = 0;
push();
textFont(fontName);
for (let rawLine of reflectionLines) {
let paragraph = rawLine.trim();
if (paragraph === "") continue; // skip empty lines
let isHeading = paragraph.startsWith("#"); // lines starting with # are headings
let lineHeight = reflectionSize * 1.55;
textSize(reflectionSize);
textStyle(NORMAL);
if (isHeading) { // headings are bigger and bold
while (paragraph.startsWith("#")) paragraph = paragraph.substring(1); // peel off the # marks one at a time
paragraph = paragraph.trim(); // then remove the leftover space
lineHeight = 44;
textSize(28);
textStyle(BOLD);
}
let currentLine = "";
let lineCount = 0;
for (let word of paragraph.split(" ")) { // I added one word at a time to the current line
let attempt = word;
if (currentLine !== "") attempt = currentLine + " " + word;
if (textWidth(attempt) > width - panelMargin * 2 && currentLine !== "") { // the next word won't fit
reflectionLayout.push({ text: currentLine, isHeading: isHeading, height: lineHeight }); // so I saved the line
lineCount++;
currentLine = word; // and start a new one with that word
} else {
currentLine = attempt;
}
}
reflectionLayout.push({ text: currentLine, isHeading: isHeading, height: lineHeight }); // the last line of the paragraph
lineCount++;
reflectionHeight += lineCount * lineHeight; // I add up the height so I know how far it can scroll
if (isHeading) reflectionHeight += 4; // a little space after headings
else reflectionHeight += 22; // and more space after paragraphs
}
pop();
}
function drawReflection() {
push();
noStroke();
fill(20, 8, 10, 238);
rect(0, 0, width, height);
textFont(fontName);
textAlign(LEFT, BASELINE);
let y = 110 - reflectionScroll; // starts near the top moved up by however far I've scrolled
for (let item of reflectionLayout) {
if (y > 50 && y < height + 30) { // I skip lines that are off screen to save work
if (item.isHeading) {
textSize(28);
textStyle(BOLD);
fill(colors.accent);// headings in coral
} else {
textSize(reflectionSize);
textStyle(NORMAL);
fill(colors.light);
}
text(item.text, panelMargin, y);
}
y += item.height;
}
fill(20, 8, 10);
rect(0, 0, width, 58);
textSize(16);
textStyle(BOLD);
fill(colors.dim);
text("Reflection | scroll with the mouse wheel or the arrow keys | press r to close",
panelMargin, 36);
pop();
}
function toggleReflection() {
showReflection = !showReflection;
if (showReflection) {
layoutReflection();
reflectionScroll = 0;
}
}
function scrollReflection(amount) {
let furthest = max(0, reflectionHeight + 170 - height);
reflectionScroll = constrain(reflectionScroll + amount, 0, furthest);
}
function mouseWheel(event) {
if (!showReflection) return;
scrollReflection(event.delta);
return false;
}
function mousePressed() {
if (showReflection) showReflection = false;
else startWord(playPos, phase);
}
function keyPressed() {
if (key === "r" || key === "R") toggleReflection();
else if (keyCode === ESCAPE && showReflection) showReflection = false;
else if (showReflection && keyCode === UP_ARROW) scrollReflection(-60);
else if (showReflection && keyCode === DOWN_ARROW) scrollReflection(60);
else if (keyCode === RIGHT_ARROW || keyCode === ENTER) startWord(playPos + 1, 0);// next word
else if (keyCode === LEFT_ARROW) startWord(playPos - 1, 0);// previous word
else if (key === " ") autoPlay = !autoPlay;
else if (keyCode === UP_ARROW) {
speakSpeed = min(2, speakSpeed + 0.25);
startWord(playPos, phase);
}
else if (keyCode === DOWN_ARROW) {
speakSpeed = max(0.5, speakSpeed - 0.25);
startWord(playPos, phase);
}
else if (key === "0" || key === "1" || key === "2" || key === "3") {
focus = int(key);
startWord(playPos, 0);
}
else return;
return false;
}