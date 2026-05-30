document.addEventListener("DOMContentLoaded", function () {
  renderDestinos(destinos); // mostrar todos al cargar
  initFiltros();
  initNavToggle();
});

function renderDestinos(lista) {
  var grid = document.getElementById("destinosGrid");
  grid.innerHTML = "";

  if (lista.length === 0) {
    grid.innerHTML = "<p style='color:var(--color-muted); text-align:center; grid-column:1/-1; padding:2rem;'>No hay destinos para este filtro.</p>";
    return;
  }

  lista.forEach(function (destino, index) {
    var card = document.createElement("div");
    card.className = "dest-card fade-in";
    card.style.animationDelay = (index * 0.07) + "s";

    var imgDiv = document.createElement("div");
    imgDiv.className = "dest-card-img";
    imgDiv.textContent = destino.emoji;

    var body = document.createElement("div");
    body.className = "dest-card-body";

    var nombre = document.createElement("div");
    nombre.className = "dest-card-name";
    nombre.textContent = destino.nombre;

    var pais = document.createElement("div");
    pais.className = "dest-card-country";
    pais.textContent = "📍 " + destino.pais;

    var desc = document.createElement("p");
    desc.style.cssText = "font-size:0.85rem;color:var(--color-muted);margin:0.5rem 0 0.8rem;";
    desc.textContent = destino.descripcion;

    var tagsDiv = document.createElement("div");
    tagsDiv.className = "dest-card-tags";
    destino.tags.forEach(function (t, i) {
      var tagEl = document.createElement("span");
      tagEl.className = "tag" + (i === 0 ? " gold" : "");
      tagEl.textContent = t;
      tagsDiv.appendChild(tagEl);
    });

    var btn = document.createElement("button");
    btn.className = "btn-secondary";
    btn.style.cssText = "margin-top:1rem;padding:0.6rem 1.4rem;font-size:0.85rem;width:100%;";
    btn.textContent = "Seleccionar destino";

    btn.addEventListener("click", function () {
      localStorage.setItem("destinoSeleccionado", JSON.stringify(destino));
      window.location.href = "actividades.html";
    });

    body.appendChild(nombre);
    body.appendChild(pais);
    body.appendChild(desc);
    body.appendChild(tagsDiv);
    body.appendChild(btn);
    card.appendChild(imgDiv);
    card.appendChild(body);
    grid.appendChild(card);
  });
}

function initFiltros() {
  var botones = document.querySelectorAll(".filter-btn");

  botones.forEach(function (btn) {
    btn.addEventListener("click", function () {
      // Quitar clase activa de todos y aplicar al actual
      botones.forEach(function (b) { b.classList.remove("active"); });
      btn.classList.add("active");

      var filtro = btn.getAttribute("data-filter");
      var resultado = filtrarPorTag(filtro); // función de data.js
      renderDestinos(resultado);
    });
  });
}

function initNavToggle() {
  var toggle = document.getElementById("navToggle");
  var navLinks = document.querySelector(".nav-links");
  if (!toggle || !navLinks) return;
  toggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}
