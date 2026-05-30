
document.addEventListener("DOMContentLoaded", function () {
  renderDestacados();
  initNavToggle();
});

function renderDestacados() {
  var contenedor = document.getElementById("featuredGrid");
  if (!contenedor) return;

  var destacados = getDestacados(); 

  contenedor.innerHTML = "";

  destacados.forEach(function (destino) {
    var card = crearTarjetaDestino(destino);
    contenedor.appendChild(card);
  });
}

function crearTarjetaDestino(destino) {
  var card = document.createElement("div");
  card.className = "dest-card fade-in";

  var imgDiv = document.createElement("div");
  imgDiv.className = "dest-card-img";
  imgDiv.textContent = destino.emoji;
  card.appendChild(imgDiv);

  var body = document.createElement("div");
  body.className = "dest-card-body";

  var nombre = document.createElement("div");
  nombre.className = "dest-card-name";
  nombre.textContent = destino.nombre;

  var pais = document.createElement("div");
  pais.className = "dest-card-country";
  pais.textContent = destino.pais;

  var tags = document.createElement("div");
  tags.className = "dest-card-tags";

  destino.tags.slice(0, 2).forEach(function (t, i) {
    var tagEl = document.createElement("span");
    tagEl.className = "tag" + (i === 0 ? " gold" : "");
    tagEl.textContent = t;
    tags.appendChild(tagEl);
  });

  body.appendChild(nombre);
  body.appendChild(pais);
  body.appendChild(tags);
  card.appendChild(body);

  card.addEventListener("click", function () {
    localStorage.setItem("destinoSeleccionado", JSON.stringify(destino));
    window.location.href = "pages/actividades.html";
  });

  return card;
}

function initNavToggle() {
  var toggle = document.getElementById("navToggle");
  var navLinks = document.querySelector(".nav-links");
  if (!toggle || !navLinks) return;

  toggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}
