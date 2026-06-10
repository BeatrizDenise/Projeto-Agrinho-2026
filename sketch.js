let pagina = 1;

function setup() {
  createCanvas(windowWidth, windowHeight); // tela cheia
  textSize(22);
  textAlign(LEFT, TOP);
}

function draw() {
  background(240);

  if (pagina === 1) {
    // Origem do alface
    fill(0);
    text("📖 Origem do Alface", 40, 40);
    text("O alface (Lactuca sativa) surgiu no Mediterrâneo.", 40, 80);
    text("Cultivado desde o Antigo Egito há mais de 4.000 anos,", 40, 110);
    text("foi levado para a Grécia, Roma e depois ao Brasil.", 40, 140);

    // Ilustração simples
    fill(255, 204, 0);
    ellipse(width - 150, 120, 100, 100); // sol
    fill(34, 139, 34);
    rect(width - 250, height - 150, 200, 100); // campo verde

  } else if (pagina === 2) {
    // Produção
    fill(0);
    text("🚜 Produção do Alface", 40, 40);
    text("Plantio por sementes, irrigação constante e colheita rápida.", 40, 80);
    text("Agricultura familiar garante alimentos frescos e saudáveis.", 40, 110);

    // Hortinha de alfaces
    for (let i = 100; i < width; i += 150) {
      drawAlface(i, height - 150);
    }

  } else if (pagina === 3) {
    // Benefícios
    fill(0);
    text("🥗 Benefícios para a Saúde", 40, 40);
    text("- Baixa caloria e rica em água.", 40, 80);
    text("- Fonte de vitaminas A, C, K e minerais.", 40, 110);
    text("- Antioxidantes e fibras que ajudam na digestão.", 40, 140);

    // Ícones simples
    fill(255, 0, 0);
    ellipse(width - 200, 150, 50, 50); // coração
    fill(200);
    rect(width - 220, 250, 40, 100); // osso
    fill(100, 100, 255);
    ellipse(width - 200, 400, 80, 50); // cérebro

  } else if (pagina === 4) {
    // Escola
    fill(0);
    text("🏫 Da horta para a escola", 40, 40);
    text("O alface chega fresquinho à merenda escolar,", 40, 80);
    text("alimentando crianças e fortalecendo a agricultura familiar.", 40, 110);

    // Crianças estilizadas
    fill(255, 224, 189);
    ellipse(width/2 - 100, height/2, 60, 60); // rosto 1
    ellipse(width/2, height/2, 60, 60);       // rosto 2
    ellipse(width/2 + 100, height/2, 60, 60); // rosto 3

    // Mesa com alface
    fill(34, 139, 34);
    rect(width/2 - 150, height/2 + 80, 300, 50);
    drawAlface(width/2 - 50, height/2 + 80);
    drawAlface(width/2 + 30, height/2 + 80);
  }
}

function keyPressed() {
  if (keyCode === ENTER) {
    pagina++;
    if (pagina > 4) pagina = 1;
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight); // ajusta ao redimensionar
}

function drawAlface(x, y) {
  // Folhas arredondadas
  fill(34, 139, 34);
  ellipse(x, y, 40, 30);
  ellipse(x - 15, y + 5, 35, 25);
  ellipse(x + 15, y + 5, 35, 25);
  ellipse(x, y - 10, 30, 20);

  // Caule
  fill(85, 107, 47);
  rect(x - 5, y + 10, 10, 10);
}
