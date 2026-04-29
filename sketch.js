let numShakes = 0;
let score = 0;
let can1;
let scene = 0;
let popped = false;
let saved = false;
let reset = false;
let shakeChance = 0;
let opn, shake, video;
function preload(){
  img = loadImage('/images/soda1.png');
  bebas = loadFont('/fonts/BebasNeue-Regular.ttf');
  hel = loadFont('/fonts/Helvetica.ttf');
  fut = loadFont('/fonts/FuturaCyrillicMedium.ttf');
  hel2 = loadFont('/fonts/helvetica-light.ttf');
  opn = createAudio('/audio/open.mp3');
  shake = createAudio('/audio/shake.mp3');

}

function setup() {
  createCanvas(windowWidth, windowHeight);
  rectMode(CENTER);
  imageMode(CENTER);
  img.resize(600, 600);
  can1 = new Can();
  shake.play();
  shake.volume(0);
  shake.stop();  
  video = createVideo('/audio/explode.mp4');
  video.hide();
}



function draw() {
  background(255);
  textFont(fut);

  
  // image(video, windowWidth/2, windowHeight/2,windowWidth,windowHeight);

  can1.reset();
  can1.display();
  // // image(video, windowWidth/2, windowHeight/2,1000,1000);
  if(scene == 0){
    
    textSize(100);
    push();
    textAlign(RIGHT);
    // text(numShakes, windowWidth, 160);
    pop();
    textAlign(CENTER);
    text("press to shake", windowWidth/2, windowHeight/2-330);
    textSize(50);
    text("space to score", windowWidth/2, windowHeight/2-280);
    text("no affiliation with the COCA-COLA corporation", windowWidth/2, windowHeight-100);
    if(numShakes > 0){
      scene +=1;
    }
  }
  if(scene == 1){
    textSize(100);
    push();
    textAlign(RIGHT);
    // text(numShakes, windowWidth, 160);
    pop();
    if(popped){
      scene = 2;
      video.play();
    }
    if(mouseIsPressed){
      shake.loop();
      shake.volume(.5);

      shake.play();
    }
    if(!mouseIsPressed){
      shake.stop();
    }
  }
  if(scene == 2){
    image(video, windowWidth/2, windowHeight/2,windowWidth,windowHeight);

    push();
    textAlign(RIGHT);
    // text(numShakes, windowWidth, 160);
    pop();
    textSize(100);
    push();
    textAlign(CENTER);
    text("you lose", windowWidth/2, windowHeight/2 - 330);
    textSize(50);

    text("space to reset", windowWidth/2, windowHeight/2-270);

    pop();
  }
  if(scene == 3){
    textAlign(CENTER);
    textSize(50);
    text("shakes: " + numShakes, windowWidth/2, windowHeight/2 - 380);
    textSize(50);
    text("max shakes: " + can1.maxShakes, windowWidth/2, windowHeight/2 - 330);
    textSize(75);
    let sco = int(numShakes/can1.maxShakes  * 100);
    can1.x = windowWidth/2;
    can1.y = windowHeight/2;
    text("score: " + sco + "%", windowWidth/2, windowHeight/2-270);
    text("space to reset", windowWidth/2, windowHeight-100);

  }
  if(!mouseIsPressed){
      shake.stop();
  }

  // print(shakeChance)
  // print(scene);
}

function keyPressed() {  
  if (key === ' ' && scene == 1) {
    scene = 3;
    saved = true;
    opn.play();
  }
  else if (key === ' ' && scene == 2) {
    scene = 1;
    // numShakes = 0;
    // popped = false;
    reset = true;
    video.stop();
  }
  else if (key === ' ' && scene == 3) {
    scene = 1;
    reset = true;
  }

}

// function mousePressed(){
//   if(scene == 1){
//     shake.play();
//   }
// }

class Can{
  constructor(){
    this.x = windowWidth/2;
    this.y = windowHeight/2;
    this.isshaking = false;
    this.maxShakes = int(random(30,200));
    this.moveX = 100;
    this.move = 100;
    this.speed = 0;
    this.col = "blue";
  }
  display(){
    push();
    noStroke();
    fill(this.col);
    if(mouseIsPressed && frameCount%5 == 0 && !popped && !saved){
      this.shake();
    }
    this.warning();
    this.explode();
    image(img, this.x, this.y);
    // square(this.x, this.y, 500);
    pop();
  }
  shake(){
      if(this.move > 0){
        this.y += this.move
        // rotate(this.move/10);
        this.move = this.move * -1
      } else{
        // rotate(this.move/10);
        this.y += this.move
        this.move = this.move * -1
      }
      numShakes += 1;
      shake.play();
  }
  warning(){         
    let dist = int(this.maxShakes - numShakes);
    let lucky = random(1, 10);
    if(numShakes > 0){
      // print("hit");
      shakeChance = dist + 1;
    }
    // print(this.maxShakes);
    // print(shakeChance);
    // print(frameCount);
    // print(shakeChance);
    // print(frameCount%shakeChance);
    // if(shakeChance < 20 && frameCount%500 && shakeChance !=0){
    //   this.maxShakes += int(random(0, 1));
    // };
    if((frameCount%shakeChance == 0 || shakeChance == 0)&& !popped && !saved && lucky > 8 && scene == 1 && shakeChance != 0){
      // print("hit");
      this.shakeanim();      // this.shakeanim();
    }
  }
  shakeanim(){
      if(this.moveX > 0){
        this.x += this.moveX
        this.moveX = this.moveX * -1
      } else{
        this.x += this.moveX
        this.moveX = this.moveX * -1
      }
  }
  explode(){
    if(numShakes > this.maxShakes){
      popped = true;
      this.col = "red";
      this.x = windowWidth/2;
      this.y = windowHeight/2;
    }
  }
  reset(){
    if(reset){
      this.x = windowWidth/2;
      this.y = windowHeight/2;
      this.maxShakes = int(random(30, 200)) + int(random(1,100));
      numShakes = 0;
      popped = false;
      saved = false;
      this.col = "blue"
      reset = false;
      this.move = 100;
      shakeChance = 0;
    }
  }
}
