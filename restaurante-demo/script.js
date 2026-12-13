
/* =================================
   1. BUSCADOR DEL MENÚ
================================= */

// Seleccionamos el campo de búsqueda.
const buscador = document.querySelector("#menu-search");

// Seleccionamos todos los platos.
const platos = document.querySelectorAll(".menu-card");

// Escuchamos lo que escribe el usuario.
buscador.addEventListener("input", function () {

    // Convertimos el texto a minúsculas.
    const busqueda = buscador.value.toLowerCase().trim();

    // Recorremos todos los platos.
    platos.forEach(function (plato) {

        // Obtenemos el nombre y descripción.
        const contenido = plato.textContent.toLowerCase();

        // Comprobamos si coincide con la búsqueda.
        if (contenido.includes(busqueda)) {

            plato.style.display = "";

        } else {

            plato.style.display = "none";

        }

    });

});

console.log("Casa Toscana: buscador activado.");
