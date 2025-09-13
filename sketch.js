let video;
let vScale = 10;
let posterizeLevels = 2; // Number of color levels per channel (can be 2–8)
let canvas;

function setup() {
   canvas = createCanvas(640, 480);
  canvas.position((windowWidth - width) / 2, (windowHeight - height) / 2);
  pixelDensity(1);
  video = createCapture(VIDEO, { flipped: true });
  video.size(width / vScale, height / vScale);
  video.hide();
  noStroke();
  colorMode(RGB, 255);
  
// Snapshot button
  snapshotButton = createButton('Take Picture');
  snapshotButton.position((windowWidth - snapshotButton.width) / 2, (windowHeight + height) / 2 + 10);
  snapshotButton.mousePressed(takePicture);
}

function takePicture() {
  saveCanvas('snapshot', 'png');
}

function posterize(value, levels) {
  let step = 255 / (levels - 1);
  return round(value / step) * step;
}

function draw() {
  background(255); // white paper background
  video.loadPixels();

  blendMode(MULTIPLY); // simulate ink layering

  for (let y = 0; y < video.height; y++) {
    for (let x = 0; x < video.width; x++) {
      let index = (x + y * video.width) * 4;
      
      // Posterize each color channel
      let r = posterize(video.pixels[index], posterizeLevels);
      let g = posterize(video.pixels[index + 1], posterizeLevels);
      let b = posterize(video.pixels[index + 2], posterizeLevels);

      // Convert RGB to CMY
      let c = 1 - r / 255;
      let m = 1 - g / 255;
      let yCol = 1 - b / 255;

      let px = x * vScale;
      let py = y * vScale;

     push();
     translate(px, py);
     rotate(radians(random(-5, 5))); // small rotation
     let jx = random(-2, 2); // jitter x
      let jy = random(-2, 2); // jitter y

      // Cyan dot
      fill(0, 170, 233,c * 160);
      rect(-5 + jx, -2 + jy, vScale, vScale);

      // Magenta dot
      fill(217, 45, 138, m * 160);
      rect(10 + jx, -10 + jy, vScale, vScale);

      // Yellow dot
      fill(255, 243, 74, yCol * 160);
      rect(-20 + jx, 20 + jy, vScale, vScale);

      pop();
    }
  }

  blendMode(BLEND); // reset to default
}
function windowResized() {
  // Re-center canvas and button on window resize
  canvas.position((windowWidth - width) / 2, (windowHeight - height) / 2);
  snapshotButton.position((windowWidth - snapshotButton.width) / 2, (windowHeight + height) / 2 + 10);
}