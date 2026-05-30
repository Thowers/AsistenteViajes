document.addEventListener("DOMContentLoaded", function () {
  renderResumenDestino();
  renderResumenClima();
  renderResumenActividades();
  initLimpiar();
  initNavToggle();
});

function renderResumenDestino() {
  var contenedor = document.getElementById("resumenDestino");
  var datos = localStorage.getItem("destinoSeleccionado");

  if (!datos) {
    contenedor.innerHTML = '<div class="resumen-empty">No has seleccionado un destino aún. <a href="destinos.html" style="color:var(--color-accent);">Explorar destinos →</a></div>';
    return;
  }

  var destino = JSON.parse(datos);

  var div = document.createElement("div");
  div.className = "resumen-dest";

  var icono = document.createElement("div");
  icono.className = "resumen-dest-icon";
  icono.textContent = destino.emoji;

  var info = document.createElement("div");
  info.className = "resumen-dest-info";
  info.innerHTML =
    "<h3>" + destino.nombre + "</h3>" +
    "<p>📍 " + destino.pais + "</p>" +
    "<p style='margin-top:0.4rem;font-size:0.88rem;'>" + destino.descripcion + "</p>";

  var tags = document.createElement("div");
  tags.className = "dest-card-tags";
  tags.style.marginTop = "0.8rem";
  destino.tags.forEach(function (t, i) {
    var tag = document.createElement("span");
    tag.className = "tag" + (i === 0 ? " gold" : "");
    tag.textContent = t;
    tags.appendChild(tag);
  });
  info.appendChild(tags);

  div.appendChild(icono);
  div.appendChild(info);
  contenedor.innerHTML = "";
  contenedor.appendChild(div);
}

function renderResumenClima() {
  var contenedor = document.getElementById("resumenClima");
  var datos = localStorage.getItem("climaResumen");

  if (!datos) {
    contenedor.innerHTML = '<div class="resumen-empty">No has consultado el clima aún. <a href="clima.html" style="color:var(--color-accent);">Ver clima →</a></div>';
    return;
  }

  var clima = JSON.parse(datos);

  var header = document.createElement("div");
  header.style.cssText = "display:flex;align-items:center;gap:1rem;margin-bottom:1.5rem;flex-wrap:wrap;";
  header.innerHTML =
    "<span style='font-size:3rem;'>" + clima.emoji + "</span>" +
    "<div>" +
      "<div style='font-family:var(--font-display);font-size:1.4rem;color:var(--color-white);font-weight:700;'>" + clima.ciudad + ", " + clima.pais + "</div>" +
      "<div style='font-size:2rem;font-weight:900;color:var(--color-accent);'>" + clima.temp + "°C</div>" +
      "<div style='color:var(--color-muted);text-transform:capitalize;'>" + clima.desc + "</div>" +
    "</div>";

  var grid = document.createElement("div");
  grid.className = "resumen-clima-grid";

  var detalles = [
    { label: "Temperatura", val: clima.temp + "°C" },
    { label: "Humedad", val: clima.humedad + "%" },
    { label: "Viento", val: clima.viento + " km/h" }
  ];

  detalles.forEach(function (d) {
    var item = document.createElement("div");
    item.className = "resumen-clima-item";
    item.innerHTML =
      "<div class='rci-label'>" + d.label + "</div>" +
      "<div class='rci-val'>" + d.val + "</div>";
    grid.appendChild(item);
  });

  contenedor.innerHTML = "";
  contenedor.appendChild(header);
  contenedor.appendChild(grid);
}

function renderResumenActividades() {
  var contenedor = document.getElementById("resumenActividades");
  var datos = localStorage.getItem("destinoSeleccionado");

  if (!datos) {
    contenedor.innerHTML = '<div class="resumen-empty">Selecciona un destino para ver sus actividades.</div>';
    return;
  }

  var destino = JSON.parse(datos);
  var lista = getActividadesByDestino(destino.id); // función de data.js

  if (lista.length === 0) {
    contenedor.innerHTML = '<div class="resumen-empty">No hay actividades registradas para este destino.</div>';
    return;
  }

  var listaDiv = document.createElement("div");
  listaDiv.className = "resumen-act-list";

  lista.forEach(function (act) {
    var item = document.createElement("div");
    item.className = "resumen-act-item";
    item.innerHTML =
      "<span>" + act.icono + "</span>" +
      "<div>" +
        "<p>" + act.nombre + "</p>" +
        "<span style='font-size:0.78rem;color:var(--color-accent);font-weight:600;text-transform:uppercase;letter-spacing:0.05em;'>" + act.categoria + "</span>" +
      "</div>";
    listaDiv.appendChild(item);
  });

  contenedor.innerHTML = "";
  contenedor.appendChild(listaDiv);
}

function initLimpiar() {
  var btn = document.getElementById("limpiarBtn");
  btn.addEventListener("click", function () {
    if (confirm("¿Seguro que quieres limpiar tu viaje? Se borrarán el destino y el clima guardados.")) {
      localStorage.removeItem("destinoSeleccionado");
      localStorage.removeItem("climaResumen");
      // Recargar la página para reflejar los cambios
      window.location.reload();
    }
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
