   function obtenerSaludo() {
      const hora = new Date().getHours();
      if (hora < 12) return "¡Buenos días!";
      if (hora < 18) return "¡Buenas tardes!";
      return "¡Buenas noches!";
    }

    document.getElementById("saludo").textContent = obtenerSaludo();
    document.getElementById("fecha").textContent = 
      "Hoy es " + new Date().toLocaleDateString("es-MX", { weekday: "long", year: "numeric", month: "long", day: "numeric" });