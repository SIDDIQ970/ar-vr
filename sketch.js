let capture;
let model1, model2, model3;
let activeModel = null;
let objects = [];

let soundTopi, soundKacamata, soundKalung;

function preload() {
  model1 = loadModel('model1.obj', true); // TOPI
  model2 = loadModel('model2.obj', true); // KACAMATA
  model3 = loadModel('model3.obj', true); // KALUNG

  soundTopi = loadSound('topi.mp3');
  soundKacamata = loadSound('kacamata.mp3');
  soundKalung = loadSound('kalung.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight, WEBGL);

  capture = createCapture(VIDEO);
  capture.size(640, 480);
  capture.hide();

  noStroke();
}

function draw() {
  // ===== BACKGROUND KAMERA =====
  push();
  translate(-width / 2, -height / 2);
  image(capture, 0, 0, width, height);
  pop();

  // ===== LIGHTING LEBIH HIDUP =====
  ambientLight(60);

  directionalLight(255, 255, 255, 0.4, 0.8, -1);
  directionalLight(180, 180, 180, -0.5, 0.5, -0.2);

  pointLight(255, 255, 255, 0, -200, 300);
  pointLight(120, 255, 120, 200, 0, 200); // efek hijau

  for (let obj of objects) {
    push();

    let floatY = sin(frameCount * 0.03 + obj.phase) * 6;
    translate(obj.x, obj.y + floatY, 0);
    rotateX(PI);
    rotateY(frameCount * 0.01);
    scale(obj.scale);

    // ===== MATERIAL PER MODEL =====
    if (obj.type === 'topi') {
      specularMaterial(255, 215, 0); // KUNING EMAS
      shininess(120);
    }

    if (obj.type === 'kacamata') {
      specularMaterial(180, 220, 255); // BIRU KILAP
      shininess(150);
    }

    if (obj.type === 'kalung') {
      specularMaterial(0, 255, 120); // HIJAU EMERALD
      shininess(200);
    }

    model(obj.model);
    pop();
  }
}

function mousePressed() {
  if (!activeModel) return;

  let type =
    activeModel === model1 ? 'topi' :
    activeModel === model2 ? 'kacamata' :
    'kalung';

  objects.push({
    model: activeModel,
    type: type,
    x: mouseX - width / 2,
    y: mouseY - height / 2,
    phase: random(TWO_PI),
    scale: 1.3
  });

  playSound(type);
}

function playSound(type) {
  if (type === 'topi') soundTopi.play();
  if (type === 'kacamata') soundKacamata.play();
  if (type === 'kalung') soundKalung.play();
}

function selectAsset(name) {
  document.querySelectorAll('.ui-btn').forEach(b => b.classList.remove('active'));
  event.target.closest('button').classList.add('active');

  if (name === 'model1') activeModel = model1;
  if (name === 'model2') activeModel = model2;
  if (name === 'model3') activeModel = model3;
}

function resetAR() {
  objects = [];
  activeModel = null;
}

function takeSnapshot() {
  saveCanvas('snapshot', 'png');
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
