let img;
let px=0;
let py=0;
function preload() {
  img=loadImage('perro.jpg');
}

function setup () {
  createCanvas(400, 400);
  
  
}
function draw() { 
  background(255);
  if (keyIsDown(LEFT_ARROW)==true) px -= 5;
  if (keyIsDown(RIGHT_ARROW)==true) px += 5;
  if (keyIsDown(UP_ARROW)==true) py  -= 5;
  if (keyIsDown(DOWN_ARROW)==true) py  += 5;
  tint (230,230,0);
  image(img,0+px,0+py,200,200);
  tint (0,255,255);
  image(img,180+px,150+py,200,200);
  tint(255,255,255);
  image(img,0+px,210+py,190,190);
  
  
}