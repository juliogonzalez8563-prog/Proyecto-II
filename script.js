function initMap() {
    const bikeZone = { lat: -33.4489, lng: -70.6693 }; // cambia por tu ubicación
    const map = new google.maps.Map(document.getElementById("map"), {
      zoom: 14,
      center: bikeZone,
    });
    new google.maps.Marker({ position: bikeZone, map, title: "BIKE ZONE" });
  }
  
  document.addEventListener("DOMContentLoaded", () => {
    const horarios = [
      { dia: "Lunes - Viernes", horario: "09:00 - 18:00", actividad: "Tienda y Taller" },
      { dia: "Sábado", horario: "10:00 - 16:00", actividad: "Eventos BMX" },
      { dia: "Domingo", horario: "Cerrado", actividad: "Descanso" },
    ];
    const tabla = document.getElementById("schedule-body");
    horarios.forEach(h => {
      const fila = document.createElement("tr");
      fila.innerHTML = `<td>${h.dia}</td><td>${h.horario}</td><td>${h.actividad}</td>`;
      tabla.appendChild(fila);
    });
  
    const form = document.getElementById("contactForm");
    form.addEventListener("submit", e => {
      e.preventDefault();
      document.getElementById("mensaje-confirmacion").textContent = "✅ Mensaje enviado correctamente.";
      form.reset();
    });
  });
  