const size = 700

let start = true;
let done = true;

let foods = Array(60);
let cubes = Array(foods.length);

function Box(button){
  rect(button.posX, button.posY, button.x, button.y);
}

class Food {
  constructor(name, cookSpeed, doneness, salty, spicy){
    this.name = name;
    this.cookSpeed = cookSpeed;
    this.doneness = doneness;
    this.salty = salty;
    this.spicy = spicy;
  }
}

// This was really late when I did this, I just really didn't feel like make this part good
// There is also an excessive amount of magic numbers which I failed to solve
// But there is some good nuggets here and there aswell

foods[0] = new Food("boeuf", 0.05, 0, 0, 0);
foods[1] = new Food("boeuf", 0.055, 0, 0, 0);
foods[2] = new Food("boeuf", 0.059, 0, 0, 0);
foods[3] = new Food("boeuf", 0.06, 0, 0, 0);
foods[4] = new Food("boeuf", 0.048, 0, 0, 0);
foods[5] = new Food("boeuf", 0.053, 0, 0, 0);
foods[6] = new Food("boeuf", 0.051, 0, 0, 0);
foods[7] = new Food("boeuf", 0.058, 0, 0, 0);
foods[8] = new Food("boeuf", 0.047, 0, 0, 0);
foods[9] = new Food("boeuf", 0.05, 0, 0, 0);
foods[10] = new Food("onion", 0.05, 0, 0, 0);
foods[11] = new Food("onion", 0.06, 0, 0, 0);
foods[12] = new Food("onion", 0.057, 0, 0, 0);
foods[13] = new Food("onion", 0.054, 0, 0, 0);
foods[14] = new Food("onion", 0.052, 0, 0, 0);
foods[15] = new Food("boeuf", 0.05, 0, 0, 0);
foods[16] = new Food("boeuf", 0.055, 0, 0, 0);
foods[17] = new Food("boeuf", 0.059, 0, 0, 0);
foods[18] = new Food("boeuf", 0.06, 0, 0, 0);
foods[19] = new Food("boeuf", 0.048, 0, 0, 0);
foods[20] = new Food("boeuf", 0.053, 0, 0, 0);
foods[21] = new Food("boeuf", 0.051, 0, 0, 0);
foods[22] = new Food("boeuf", 0.058, 0, 0, 0);
foods[23] = new Food("boeuf", 0.047, 0, 0, 0);
foods[24] = new Food("boeuf", 0.05, 0, 0, 0);
foods[25] = new Food("onion", 0.05, 0, 0, 0);
foods[26] = new Food("onion", 0.06, 0, 0, 0);
foods[27] = new Food("onion", 0.057, 0, 0, 0);
foods[28] = new Food("onion", 0.054, 0, 0, 0);
foods[29] = new Food("onion", 0.052, 0, 0, 0);
foods[30] = new Food("boeuf", 0.05, 0, 0, 0);
foods[31] = new Food("boeuf", 0.055, 0, 0, 0);
foods[32] = new Food("boeuf", 0.059, 0, 0, 0);
foods[33] = new Food("boeuf", 0.06, 0, 0, 0);
foods[34] = new Food("boeuf", 0.048, 0, 0, 0);
foods[35] = new Food("boeuf", 0.053, 0, 0, 0);
foods[36] = new Food("boeuf", 0.051, 0, 0, 0);
foods[37] = new Food("boeuf", 0.058, 0, 0, 0);
foods[38] = new Food("boeuf", 0.047, 0, 0, 0);
foods[39] = new Food("boeuf", 0.05, 0, 0, 0);
foods[40] = new Food("onion", 0.05, 0, 0, 0);
foods[41] = new Food("onion", 0.06, 0, 0, 0);
foods[42] = new Food("onion", 0.057, 0, 0, 0);
foods[43] = new Food("onion", 0.054, 0, 0, 0);
foods[44] = new Food("onion", 0.052, 0, 0, 0);
foods[45] = new Food("boeuf", 0.05, 0, 0, 0);
foods[46] = new Food("boeuf", 0.055, 0, 0, 0);
foods[47] = new Food("boeuf", 0.059, 0, 0, 0);
foods[48] = new Food("boeuf", 0.06, 0, 0, 0);
foods[49] = new Food("boeuf", 0.048, 0, 0, 0);
foods[50] = new Food("boeuf", 0.053, 0, 0, 0);
foods[51] = new Food("boeuf", 0.051, 0, 0, 0);
foods[52] = new Food("boeuf", 0.058, 0, 0, 0);
foods[53] = new Food("boeuf", 0.047, 0, 0, 0);
foods[54] = new Food("boeuf", 0.05, 0, 0, 0);
foods[55] = new Food("onion", 0.05, 0, 0, 0);
foods[56] = new Food("onion", 0.06, 0, 0, 0);
foods[57] = new Food("onion", 0.057, 0, 0, 0);
foods[58] = new Food("onion", 0.054, 0, 0, 0);
foods[59] = new Food("onion", 0.052, 0, 0, 0);

function setup() {
  createCanvas(size * 4 / 3, size);
  noStroke();

  textSize(50);
  colorMode(HSB);

  for (let i=0; i<foods.length; i++){
    const sat = foods[i].name == "boeuf" ? 70 : 0;
    const len = Math.random() * 110;
    const theta = Math.random() * 2 * Math.PI;
    cubes[i] = new cube(sat, Math.cos(theta) * len, Math.sin(theta) * len, 0);
  }
}

// Interval for cooking
setInterval(() => {
  if (!done){
    foods.forEach((food) => food.doneness += food.cookSpeed);
  }
}, 250);

class button {
  constructor(name, posX, posY, x, y, value, val){
    this.name = name;
    this.posX = posX;
    this.posY = posY;
    this.x = x;
    this.y = y;
    this.value = value;
    this.val = this.value;
  }
  over(){
    if (mouseX < (this.posX + this.x) && mouseX > (this.posX) && mouseY < (this.posY + this.y) && mouseY > (this.posY)){
      if (!mouseIsPressed)
        this.val = 50;
      else
        this.val = 25;
      return true;
    }else{
      this.val = this.value;
      return false;
    }
  }
}

const salt = new button("+salt", 100, 500, 150, 100, 100);
const pepper = new button("+pepper", 340, 500, 225, 100, 0);
const serve =  new button("Serve!", 650, 500, 190, 100, 90);

function mouseReleased() {
  if (salt.over()){
    foods.forEach((food) => food.salty += Math.random() * 2000 * food.cookSpeed / foods.length);
  }

  if (pepper.over()){
    foods.forEach((food) => food.spicy += Math.random() * 1000 * food.cookSpeed / foods.length);
  }

  if (serve.over()){
    done = true;
  }

  if(start){
    start = false;
    done = false;
  }
}

function rateFood(){
  const horrible = foods.filter((food) => food.doneness < 10 || food.doneness > 25).length == 0 ? 4 : 0;
  const saltLv = foods.filter((food) => food.salty >= 3 && food.salty <= 8).length/foods.length * 2;
  const spiceLv = foods.filter((food) => food.spicy > 2 && food.spicy <= 8).length/foods.length * 2;
  const doneLv = foods.filter((food) => food.doneness >= 15 && food.doneness <= 20).length/foods.length * 2;
  let score = horrible;
  score = saltLv != undefined ? score += saltLv : score;
  score = spiceLv != undefined ? score += spiceLv : score;
  score = doneLv != undefined ? score += doneLv : score;
  
  if (score <= 2){
    return 0;
  }else if (score > 2 && score <= 5){
    return 1;
  }else if (score > 5 && score <= 8){
    return 2;
  }else{
    return 3;
  }
}

class cube {
  constructor(sat, x, y, rot){ // never ended up using rot :/
    this.sat = sat;
    this.x = x;
    this.y = y;
    this.rot = rot;
  }
}

function draw() {
  background(0, 0, 40);
  textSize(50);

  salt.over();
  pepper.over();
  serve.over();

  fill(0, 0, salt.val);
  Box(salt);
  fill(0, 0, 0);
  text(salt.name, salt.posX + salt.x/8, salt.posY + salt.y*9/14);

  fill(0, 0, pepper.val);
  Box(pepper);
  fill(0, 0, 100);
  text(pepper.name, pepper.posX + pepper.x/12, pepper.posY + pepper.y*9/14);

  fill(90, 70, serve.val);
  Box(serve);
  fill(0, 0 ,0);
  text(serve.name, serve.posX + serve.x/7, serve.posY + serve.y*9/14);

  fill(0, 0, 20);
  quad(450, 225, 750, 225, 750, 275, 450, 275);
  fill(0, 0, 10);
  circle(450, 250, 300);
  fill(0, 0, 30);
  circle(450, 250, 280);

  for(let i=0; i<cubes.length; i++){
    fill(0, cubes[i].sat, 100 - 4 * foods[i].doneness);
    square(cubes[i].x + 450, cubes[i].y + 250, 30);
  }

  if(start){
    textSize(100);
    fill(0, 0, 0)
    text("Click to start!", 180, 200);
  }else{
    if (done){
      textSize(100);
      fill(0, 0, 0)
      text(`You got ${rateFood()} stars!`, 130, 200);
    }
  }
}