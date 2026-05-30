//API KEY cargada desde config.js

var API_URL = "https://api.openweathermap.org/data/2.5/weather";

var climaActual = null;

// Inicializar cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", function () {
  initBusqueda();
  renderBotonesRapidos();
  initNavToggle();

  // Si viene un destino seleccionado desde localStorage, consultar su clima
  var destinoGuardado = localStorage.getItem("destinoSeleccionado");
  if (destinoGuardado) {
    var destino = JSON.parse(destinoGuardado);
    consultarClima(destino.ciudad_api);
    document.getElementById("ciudadInput").value = destino.nombre;
  }
});

function initBusqueda() {
  var btn = document.getElementById("buscarBtn");
  var input = document.getElementById("ciudadInput");

  // Clic en botón de buscar
  btn.addEventListener("click", function () {
    var ciudad = input.value.trim();
    if (ciudad) {
      consultarClima(ciudad);
    } else {
      mostrarError("Por favor ingresa el nombre de una ciudad.");
    }
  });

  input.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      btn.click();
    }
  });
}

function consultarClima(ciudad) {
  mostrarCargando();

  var url = API_URL +
    "?q=" + encodeURIComponent(ciudad) +
    "&appid=" + API_KEY +
    "&units=metric" +      
    "&lang=es";            

  fetch(url)
    .then(function (response) {
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error("Ciudad no encontrada. Verifica el nombre e intenta de nuevo.");
        }
        throw new Error("Error al consultar el clima. Intenta más tarde.");
      }
      return response.json();
    })
    .then(function (data) {
      climaActual = data;    
      mostrarClima(data);      
      limpiarStatus();         
    })
    .catch(function (error) {
      mostrarError(error.message);
    });
}

function mostrarClima(data) {
  var emoji = obtenerEmojiClima(data.weather[0].id);

  document.getElementById("wCity").textContent = data.name;
  document.getElementById("wCountry").textContent = "📍 " + data.sys.country;
  document.getElementById("wIcon").textContent = emoji;
  document.getElementById("wTemp").textContent = Math.round(data.main.temp) + "°C";
  document.getElementById("wDesc").textContent = data.weather[0].description;
  document.getElementById("wFeels").textContent = Math.round(data.main.feels_like) + "°C";
  document.getElementById("wHumidity").textContent = data.main.humidity + "%";
  document.getElementById("wWind").textContent = Math.round(data.wind.speed * 3.6) + " km/h";
  document.getElementById("wVisibility").textContent = (data.visibility / 1000).toFixed(1) + " km";
  document.getElementById("wPressure").textContent = data.main.pressure + " hPa";
  document.getElementById("wMinMax").textContent = Math.round(data.main.temp_min) + "° / " + Math.round(data.main.temp_max) + "°";

  document.getElementById("weatherCard").classList.add("visible");

  initGuardarClima(data);
}

function initGuardarClima(data) {
  var btn = document.getElementById("guardarClimaBtn");
  btn.onclick = function () {
    var climaResumen = {
      ciudad: data.name,
      pais: data.sys.country,
      temp: Math.round(data.main.temp),
      desc: data.weather[0].description,
      humedad: data.main.humidity,
      viento: Math.round(data.wind.speed * 3.6),
      emoji: obtenerEmojiClima(data.weather[0].id)
    };
    localStorage.setItem("climaResumen", JSON.stringify(climaResumen));
    btn.textContent = "✅ Guardado en tu viaje";
    btn.style.background = "#22c55e";
    setTimeout(function () {
      btn.textContent = "Guardar en mi viaje ✈";
      btn.style.background = "";
    }, 2500);
  };
}

function obtenerEmojiClima(codigo) {
  if (codigo >= 200 && codigo < 300) return "⛈";   
  if (codigo >= 300 && codigo < 400) return "🌦";   
  if (codigo >= 500 && codigo < 600) return "🌧";   
  if (codigo >= 600 && codigo < 700) return "❄️";   
  if (codigo >= 700 && codigo < 800) return "🌫";   
  if (codigo === 800) return "☀️";                  
  if (codigo === 801) return "🌤";                   
  if (codigo === 802) return "⛅";             
  if (codigo >= 803) return "☁️";                  
  return "🌡";                                      
}

function renderBotonesRapidos() {
  var contenedor = document.getElementById("quickButtons");
  destinos.slice(0, 6).forEach(function (d) {
    var btn = document.createElement("button");
    btn.className = "filter-btn";
    btn.textContent = d.emoji + " " + d.nombre;
    btn.addEventListener("click", function () {
      document.getElementById("ciudadInput").value = d.nombre;
      consultarClima(d.ciudad_api);
    });
    contenedor.appendChild(btn);
  });
}

function mostrarCargando() {
  document.getElementById("weatherCard").classList.remove("visible");
  document.getElementById("weatherStatus").innerHTML =
    "<div class='weather-loading'>⏳ Consultando clima...</div>";
}

function mostrarError(mensaje) {
  document.getElementById("weatherCard").classList.remove("visible");
  document.getElementById("weatherStatus").innerHTML =
    "<div class='weather-error'>⚠️ " + mensaje + "</div>";
}

function limpiarStatus() {
  document.getElementById("weatherStatus").innerHTML = "";
}

function initNavToggle() {
  var toggle = document.getElementById("navToggle");
  var navLinks = document.querySelector(".nav-links");
  if (!toggle || !navLinks) return;
  toggle.addEventListener("click", function () {
    navLinks.classList.toggle("open");
  });
}
