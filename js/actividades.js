document.addEventListener("DOMContentLoaded", function () {
  poblarSelector();
  initSelector();
  cargarDestinoGuardado();
  initNavToggle();
});

function poblarSelector() {
  var select = document.getElementById("destinoSelect");
  destinos.forEach(function (d) {
    var option = document.createElement("option");
    option.value = d.id;
    option.textContent = d.emoji + " " + d.nombre + " — " + d.pais;
    select.appendChild(option);
  });
}

function initSelector() {
  var select = document.getElementById("destinoSelect");
  select.addEventListener("change", function () {
    var id = parseInt(select.value);
    if (!id) {
      limpiarActividades();
      return;
    }
    var destino = getDestinoById(id);
    mostrarDestinoInfo(destino);
    renderActividades(id);
  });
}

function cargarDestinoGuardado() {
  var guardado = localStorage.getItem("destinoSeleccionado");
  if (!guardado) return;

  var destino = JSON.parse(guardado);
  var select = document.getElementById("destinoSelect");
  select.value = destino.id;

  mostrarDestinoInfo(destino);
  renderActividades(destino.id);
}

function mostrarDestinoInfo(destino) {
  document.getElementById("destInfoEmoji").textContent = destino.emoji;
  document.getElementById("destInfoNombre").textContent = destino.nombre;
  document.getElementById("destInfoPais").textContent = "📍 " + destino.pais;
  document.getElementById("destInfoDesc").textContent = destino.descripcion;
  document.getElementById("destinoInfo").style.display = "block";

  var btnGuardar = document.getElementById("guardarDestinoBtn");
  btnGuardar.onclick = function () {
    localStorage.setItem("destinoSeleccionado", JSON.stringify(destino));
    btnGuardar.textContent = "✅ Guardado";
    btnGuardar.style.background = "#22c55e";
    setTimeout(function () {
      btnGuardar.textContent = "Guardar en mi viaje";
      btnGuardar.style.background = "";
    }, 2000);
  };
}

function renderActividades(destinoId) {
  var grid = document.getElementById("actGrid");
  var lista = getActividadesByDestino(destinoId);
  grid.innerHTML = "";

  if (lista.length === 0) {
    grid.innerHTML = "<p style='color:var(--color-muted);grid-column:1/-1;text-align:center;padding:2rem;'>No hay actividades registradas para este destino.</p>";
    return;
  }

  lista.forEach(function (actividad, i) {
    var card = document.createElement("div");
    card.className = "act-card fade-in";
    card.style.animationDelay = (i * 0.08) + "s";

    var icono = document.createElement("div");
    icono.className = "act-card-icon";
    icono.textContent = actividad.icono;

    var nombre = document.createElement("h3");
    nombre.textContent = actividad.nombre;

    var desc = document.createElement("p");
    desc.textContent = actividad.descripcion;

    var cat = document.createElement("div");
    cat.className = "act-category";
    cat.textContent = "# " + actividad.categoria;

    card.appendChild(icono);
    card.appendChild(nombre);
    card.appendChild(desc);
    card.appendChild(cat);
    grid.appendChild(card);
  });
}

function limpiarActividades() {
  document.getElementById("destinoInfo").style.display = "none";
  document.getElementById("actGrid").innerHTML =
    "<p style='color:var(--color-muted);grid-column:1/-1;text-align:center;padding:3rem 0;'>Elige un destino para ver sus actividades recomendadas.</p>";
}

function initNavToggle() {
  var toggle = document.getElementById("navToggle");
  var navLinks = document.querySelector(".nav-links");
  if (!toggle || !navLinks) return;
  toggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}
