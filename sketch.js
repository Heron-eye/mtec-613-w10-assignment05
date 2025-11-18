// make sin [-1,1] to [minVal, maxVal]
function sinMap(t, minVal, maxVal) {
  let s = (sin(t) + 1) / 2;   // to 0~1
  return lerp(minVal, maxVal, s);
}

// --- Ball Class ---
class DoubleBall {
  constructor(x, y, vx, vy, baseSize) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.baseSize = baseSize;
    // every ball in their position
    this.t = random(1000); 
  }

  update() {
    // position update
    this.x += this.vx;
    this.y += this.vy;

    // bounce back
    if (this.x < 0 || this.x > width)  this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;

    // go with time（for sinMap）
    this.t += 0.05;
  }

  display() {
    // size change with sin
    let size = sinMap(this.t, this.baseSize * 0.4, this.baseSize);

    // change to black color
    let r = sinMap(this.t, 255, 0);
    let g = sinMap(this.t + 0.8, 255, 0);
    let b = sinMap(this.t + 1.6, 255, 0);

    fill(r, g, b);

    // double ball
    circle(this.x, this.y, size);
    circle(this.x + size * 1, this.y + size * 1, size * 1);
  }
}

// main
let balls = [];

function setup() {
  createCanvas(500, 350);

  // 3 DoubleBalls
  for (let i = 0; i < 3; i++) {
    balls.push(
      new DoubleBall(
        random(width),
        random(height),
        random(1.5, 3) * (random() < 0.5 ? 1 : -1),
        random(1.5, 3) * (random() < 0.5 ? 1 : -1),
        random(40, 70)
      )
    );
  }
}

function draw() {
  background("white"); 

  // update & draw balls
  for (let b of balls) {
    b.update();
    b.display();
  }
}
