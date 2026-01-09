// -----------------------------
// EFECTO HOVER (sin jQuery)
// -----------------------------
function hoverScale(id) {
  const elemento = document.getElementById(id);

  elemento.addEventListener("mouseenter", () => {
    elemento.style.transform = "scale(1.2)";
  });

  elemento.addEventListener("mouseleave", () => {
    elemento.style.transform = "scale(1)";
  });
}

// Activar hover
hoverScale("texto");
hoverScale("titulo");
hoverScale("imagen");

// -----------------------------
// CAMBIO DE CONTENIDO
// -----------------------------
let temporizador = null;

function cambiarContenido(opcion) {
  const imagen = document.getElementById("imagen");
  const descripcion = document.getElementById("descripcion");
  const textoExtra = document.getElementById("textoExtra");

  if (temporizador) clearTimeout(temporizador);

  switch (opcion) {
    case 1:
      imagen.src = "imaganes/banda.jpg";
      descripcion.textContent = "Las armas rosas";
      textoExtra.textContent = "Es una banda de rock cultura";
      break;

    case 2:
      imagen.src = "imaganes/rey.jpg";
      descripcion.textContent = "Un Rey";
      textoExtra.textContent = "Pero de los god banda";
      break;

    case 3:
      imagen.src = "imaganes/bunny.jpg";
      descripcion.textContent = "Es el que dice: ¡Qué hay de nuevo viejo!";
      textoExtra.textContent = "Es un conejo bro por si tenías dudas";
      break;

    case 4:
      imagen.src = "imaganes/gohan.jpg";
      descripcion.textContent = "Dragon Ball";
      textoExtra.textContent = "Es un anime de los god";
      break;

    case 5:
      imagen.src = "imaganes/spiderman.jpeg";
      descripcion.textContent = "Spiderman";
      textoExtra.textContent = "La arañita de la marvel banda";
      break;
  }

  temporizador = setTimeout(() => {
    imagen.src = "imaganes/pablo.jpg";
    descripcion.textContent = "TA CON MADRE EL PABLO SI O NO?";
    textoExtra.textContent = ":b";
  }, 6000);
}
