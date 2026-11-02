const size = 800;

const UNIT_BLANK = 0;
const UNIT_SNAKE = 1;
const UNIT_APPLE = 2;

const gridSquares = 32;
const a = size/gridSquares;
let grid = new Array(gridSquares);

let posX = gridSquares/2;
let posY = gridSquares/2;
let inp = 0;

let lose = false;
let start = false;

let body = [];
let bodyLength = 0;
const startBodyLength = 3;

let empty = [] // List of type UNIT_BLANK spaces

class Unit {
  constructor(x, y, type){
    this.x = x;
    this.y = y;
    this.type = type;
  }

  getType(){
    return this.type;
  }

  setType(x){
    this.type = x;
  }
}

function apple(){
  let x = Math.floor(empty.length * random());
  empty[x].setType(UNIT_APPLE);
  empty.splice(x, 1);
}

function setup() {
  createCanvas(size, size);
  frameRate(18);

  // creates the grid
  for (let i=0; i<gridSquares; i++){
    grid[i] = new Array(gridSquares);
    for (let j=0; j<gridSquares; j++){
      grid[i][j] = new Unit(i, j, UNIT_BLANK);
      empty[i * gridSquares + j] = grid[i][j];
    }
  }

  bodyLength = startBodyLength;
  apple();
}

function keyPressed(){
  // Starts the game
  if ((keyIsDown(LEFT_ARROW) || keyIsDown('a')) && !start) // inp default as right which normally blocks left
    inp = 2; // When left is pressed it actually works with this code
  start = true;
  if ((keyIsDown(ESCAPE) || keyIsDown(ENTER)) && start){
    posX = gridSquares/2;
    posY = gridSquares/2;
    inp = 0;
    
    lose = false;
    start = false;

    body = []
    bodyLength = startBodyLength;

    for (let i=0; i<gridSquares; i++){
      for (let j=0; j<gridSquares; j++){
        grid[i][j].setType(UNIT_BLANK);
        empty[i * gridSquares + j] = grid[i][j];
      }
    } 

    apple();
    return;
  }
}

function draw() {
  // Reset Screen
  background(235, 212, 167);
  noStroke();

  for (let i=0; i<gridSquares; i++){
    for (let j=0; j<gridSquares; j++){
      if (grid[i][j].getType() == UNIT_SNAKE){
        fill(120, 140, 90);
        square(i * a, j * a, a); // draws a square if type is 1 (snake body)
      }
      if (grid[i][j].getType() == UNIT_APPLE){
        fill(255, 143, 200);
        square(i * a, j * a, a); // draws a square if type is 2 (apple)
      }
    }
  } 

  console.log(empty.length - body.length);

  // Direction changes
  if ((keyIsDown(RIGHT_ARROW) || keyIsDown('d')) && inp != 2)
    inp = 0;
  else if ((keyIsDown(DOWN_ARROW) || keyIsDown('s')) && inp != 3)
    inp = 1;
  else if ((keyIsDown(LEFT_ARROW) || keyIsDown('a')) && inp != 0)
    inp = 2;
  else if ((keyIsDown(UP_ARROW) || keyIsDown('w')) && inp != 1)
    inp = 3;

  if (!start){ // Before Start
    fill(120, 140, 90);
    square(posX * a, posY * a, a); // draws a square if type is 1 (snake body)

    // Text instructions
    textSize(65);
    fill(120, 140, 90)
    text("打 Arrow Keys", 200, 200);
  }

  if (lose){
    // Punishment
    textSize(65);
    fill(235, 123, 180)
    text("    死啦! :/", 250, 200);
  }

  if(!lose && start){
    // Movement changes
    switch(inp){
      case 0: // right
        posX++;
        break;
      case 1: // down
        posY++;
        break;
      case 2: // left
        posX--;
        break;
      case 3: // up
        posY--;
        break;
    }

    // If within bounds
    if (posX < gridSquares && posX >= 0 && posY < gridSquares && posY >= 0){

      // Add new piece of snake body
      if (grid[posX][posY].getType() == UNIT_BLANK){
        grid[posX][posY].setType(UNIT_SNAKE);
        body.push(grid[posX][posY]);

        empty.splice(grid[posX][posY], 1);
      }
      else if(grid[posX][posY].getType() == UNIT_SNAKE){ // collision
        console.log("死啦");
        lose = true;
      }
      else if(grid[posX][posY].getType() == UNIT_APPLE){ // eating
        grid[posX][posY].setType(UNIT_SNAKE);
        body.push(grid[posX][posY]);
        bodyLength++;
        apple();
      }

      // Shave the excess
      if (body.length > bodyLength){
        body[0].setType(UNIT_BLANK);  
        empty.push(body[0]);
        body.shift();
      }
    }
    else { // If not within bounds
      console.log("Outside of bounds!")
      lose = true;
    }
  }
}