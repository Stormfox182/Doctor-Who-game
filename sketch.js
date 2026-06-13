// -------------------------------
// VARIABLES GLOBALES
// -------------------------------
let estado = "inicio"; // inicio, intro1, intro2, juego, victoria, derrota
let imgInicio, imgIntro1, imgIntro2, imgMonstruo, imgLibro, imgNube, imgPersonaje, imgFondo, imgVictoria, imgGameOver;
let fuentePixel;
let musica, sonidoLibro, sonidoNube;

// Personaje
let personajeX, personajeY;
let personajeVel = 5;

// Objetos
let objetos = [];
let librosAtrapados = 0;
let monstruoTam = 400;

// Efectos
let iluminacion = 0;

// HUD
let vidas = 3;
let puntos = 0;

// Animaciones de intros
let alphaIntro1 = 0;
let alphaIntro2 = 0;

// -------------------------------
// PRELOAD
// -------------------------------
function preload() {
  fuentePixel = loadFont("Elementos/8-bit-hud.ttf");

  imgInicio = loadImage("Elementos/portada.jpg");
  imgIntro1 = loadImage("Elementos/Intro1.jpg");
  imgIntro2 = loadImage("Elementos/Intro2.jpg");
  imgMonstruo = loadImage("Elementos/monstruoignorancia.png");
  imgLibro = loadImage("Elementos/Libro.png");
  imgNube = loadImage("Elementos/Nube.png");
  imgPersonaje = loadImage("Elementos/personaje_juego.png");
  imgFondo = loadImage("Elementos/fondo_adaptado.jpg");
  imgVictoria = loadImage("Elementos/victoria.jpg");
  imgGameOver = loadImage("Elementos/derrota.jpg");

  musica = loadSound("Elementos/Musicafondo.mp3");
  sonidoLibro = loadSound("Elementos/book.mp3");
  sonidoNube = loadSound("Elementos/cloud.mp3");
}

// -------------------------------
// SETUP
// -------------------------------
function setup() {
  createCanvas(800, 600);
  textFont(fuentePixel);

  personajeX = width / 2;
  personajeY = height - 100;

  if (!musica.isPlaying()) {
    musica.setLoop(true);
    musica.play();
  }
}

// -------------------------------
// DRAW
// -------------------------------
function draw() {
  background(0);

  if (estado === "inicio") {
    mostrarInicio();
  } else if (estado === "intro1") {
    mostrarIntro1();
  } else if (estado === "intro2") {
    mostrarIntro2();
  } else if (estado === "juego") {
    jugar();
  } else if (estado === "victoria") {
    mostrarVictoria();
  } else if (estado === "derrota") {
    mostrarDerrota();
  }
}

// -------------------------------
// PANTALLAS
// -------------------------------
function mostrarInicio() {
  image(imgInicio, 0, 0, width, height);

  textFont(fuentePixel); 
  textSize(20);
  textAlign(CENTER, CENTER);

  // Parpadeo retro (oscila entre 150 y 255 de brillo)
  let brillo = map(sin(frameCount * 0.08), -1, 1, 150, 255);

  // Configuración del recuadro
  let boxWidth = 600;
  let boxHeight = 100;
  let centerX = width / 2;
  let centerY = height / 2 - 120; // mismo centro del texto

  // Dibujar recuadro alineado al texto
  fill(0, 180); // fondo oscuro semi-transparente
  stroke(255, 255, 0); // borde amarillo brillante
  strokeWeight(4);
  rectMode(CENTER); // <-- muy importante para centrarlo
  rect(centerX, centerY, boxWidth, boxHeight, 15);

  noStroke();

  // Sombra del texto
  fill(0);
  text("ATRAPA EL CONOCIMIENTO", centerX + 3, centerY);

  // Texto principal con brillo parpadeante
  fill(255, 255, 0, brillo);
  text("ATRAPA EL CONOCIMIENTO", centerX, centerY);

  rectMode(CORNER); // restablecemos para no afectar otros dibujos

  dibujarBoton(width / 2 - 100, height - 150, 200, 80, "INICIAR", () => {
    estado = "intro1";
    alphaIntro1 = 0;
  });
}

function mostrarIntro1() {
  image(imgIntro1, 0, 0, width, height);
  
   // Dibujar rectángulo semitransparente
fill(0, 0, 0, 150); // Color negro con 150 de opacidad (de 0 a 255)
rectMode(CENTER);
rect(width / 2, height - 70, 900, 160, 10); // Centrado debajo del texto, con ancho, alto y radio de las esquinas

  fill(255, 255, 255, alphaIntro1);
  textSize(20);
  textAlign(CENTER, CENTER);
  text("Estamos dentro de una biblioteca...", width / 2, height - 120);

  if (alphaIntro1 < 255) alphaIntro1 += 2;
}

function mostrarIntro2() {
  image(imgIntro2, 0, 0, width, height);
  
   // Dibujar rectángulo semitransparente
fill(0, 0, 0, 150); // Color negro con 150 de opacidad (de 0 a 255)
rectMode(CENTER);
rect(width / 2, height - 70, 900, 160, 10); // Centrado debajo del texto, con ancho, alto y radio de las esquinas

  fill(255, 255, 255, alphaIntro2);
  textSize(15);
  textAlign(CENTER, CENTER);
  text("La ignorancia viene por mi...\nNecesito recolectar libros para vencerla.", width / 2, height - 100);

  if (alphaIntro2 < 255) alphaIntro2 += 4; // más rápida
}

function jugar() {
  // Fondo
  image(imgFondo, 0, 0, width, height);

  // Monstruo
  tint(255, 255 - iluminacion);
  image(imgMonstruo, width / 2 - monstruoTam / 2, 50, monstruoTam, monstruoTam);
  noTint();

  // Personaje
  image(imgPersonaje, personajeX - 40, personajeY - 40, 80, 80);

  moverPersonaje();
  manejarObjetos();

  // HUD
  fill(255);
  textSize(24);
  textAlign(LEFT, TOP);
  text("Puntos: " + puntos, 20, 20);
  text("Vidas: " + vidas, 20, 60);

  // Condiciones de fin
  if (monstruoTam <= 50) {
    estado = "victoria";
  }
  if (vidas <= 0) {
    estado = "derrota";
  }
}

function mostrarVictoria() {
  image(imgVictoria, 0, 0, width, height);

  fill(0, 255, 0);
  textSize(20);
  textAlign(CENTER, CENTER);
  text("GANASTE!\nEl conocimiento es poder", width / 2, height / 2 - 210);

  dibujarBoton(width / 2 - 100, height - 120, 200, 80, "REINICIAR", reiniciarJuego);
}

function mostrarDerrota() {
  image(imgGameOver, 0, 0, width, height);

  fill(255, 0, 0);
  textSize(20);
  textAlign(CENTER, CENTER);
  text("Has perdido...\nNo dejes que venza la ignorancia", width / 2, height / 2 - 220);

  dibujarBoton(width / 2 - 100, height - 120, 200, 80, "REINTENTAR", reiniciarJuego);
}

// -------------------------------
// JUEGO: OBJETOS
// -------------------------------
function manejarObjetos() {
  if (frameCount % 60 === 0) {
    let tipo = random(["libro", "nube"]);
    objetos.push({ x: random(50, width - 50), y: -20, tipo: tipo });
  }

  for (let i = objetos.length - 1; i >= 0; i--) {
    let obj = objetos[i];
    obj.y += 4;

    if (obj.tipo === "libro") {
      image(imgLibro, obj.x - 20, obj.y - 20, 40, 40);
    } else {
      image(imgNube, obj.x - 25, obj.y - 25, 50, 50);
    }

    // Colisión con personaje
    if (dist(personajeX, personajeY, obj.x, obj.y) < 40) {
      if (obj.tipo === "libro") {
        librosAtrapados++;
        puntos += 10;
        monstruoTam -= 20;
        iluminacion += 15;
        sonidoLibro.play();
      } else {
        vidas--;
        sonidoNube.play();
      }
      objetos.splice(i, 1);
    } else if (obj.y > height) {
      objetos.splice(i, 1);
    }
  }
}

// -------------------------------
// CONTROLES
// -------------------------------
function moverPersonaje() {
  if (keyIsDown(LEFT_ARROW) && personajeX > 40) {
    personajeX -= personajeVel;
  }
  if (keyIsDown(RIGHT_ARROW) && personajeX < width - 40) {
    personajeX += personajeVel;
  }
  if (keyIsDown(UP_ARROW) && personajeY > 40) {
    personajeY -= personajeVel;
  }
  if (keyIsDown(DOWN_ARROW) && personajeY < height - 40) {
    personajeY += personajeVel;
  }
}

function keyPressed() {
  if (estado === "intro1" && keyCode === ENTER) {
    estado = "intro2";
    alphaIntro2 = 0;
  } else if (estado === "intro2" && keyCode === ENTER) {
    estado = "juego";
  }
}

// -------------------------------
// BOTONES
// -------------------------------
function dibujarBoton(x, y, w, h, texto, accion) {
  rectMode(CENTER);
  fill(50, 50, 200);
  rect(width / 2, height - 100,220, 60, 10);
  fill(255, 255, 0);
  textSize(15);
  textAlign(CENTER, CENTER);
  text(texto, width / 2, height - 100);

  if (mouseIsPressed &&
    mouseX > x && mouseX < x + w &&
    mouseY > y && mouseY < y + h) {
    accion();
  }
}

function reiniciarJuego() {
  estado = "inicio";
  librosAtrapados = 0;
  monstruoTam = 400;
  iluminacion = 0;
  vidas = 3;
  puntos = 0;
  objetos = [];
}