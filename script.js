
/* =================================
   CASA TOSCANA - JAVASCRIPT
================================= */

// INFORMACIÓN DE LOS PLATOS

const dishes = {

    pasta: {
        name: "Pasta artesanal",
        description:
            "Una deliciosa pasta preparada con una salsa cremosa de la casa, parmesano y hierbas aromáticas. Una combinación de sabores inspirada en la cocina italiana.",
        ingredients:
            "Pasta fresca, parmesano, crema, ajo y hierbas aromáticas.",
        price: "$32.000 COP",
        images: [
            "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=900",
            "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=900"
        ]
    },

    pizza: {
        name: "Pizza Toscana",
        description:
            "Pizza artesanal de masa horneada, acompañada de tomate, mozzarella y una selección de ingredientes frescos.",
        ingredients:
            "Masa artesanal, tomate, mozzarella y albahaca.",
        price: "$38.000 COP",
        images: [
            "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900",
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900"
        ]
    },

    risotto: {
        name: "Risotto especial",
        description:
            "Arroz de textura cremosa preparado lentamente con caldo y una selección de ingredientes frescos.",
        ingredients:
            "Arroz, caldo, parmesano, mantequilla y hierbas.",
        price: "$35.000 COP",
        images: [
            "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=900",
            "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=900"
        ]
    }

};


// =================================
// BUSCADOR DEL MENU
// =================================

const buscador = document.querySelector("#menu-search");

if (buscador) {

    const platos = document.querySelectorAll(".menu-card");
    const noResults = document.querySelector("#no-results");

    buscador.addEventListener("input", function () {

        const busqueda = buscador.value
            .toLowerCase()
            .trim();

        let visibles = 0;

        platos.forEach(function (plato) {

            const contenido = plato.textContent.toLowerCase();

            const coincide = contenido.includes(busqueda);

            plato.style.display = coincide ? "" : "none";

            if (coincide) {
                visibles++;
            }

        });

        noResults.hidden = visibles !== 0;

    });

}


// =================================
// VENTANAS DE DETALLES
// =================================

const dialog = document.querySelector("#dish-dialog");
const dishDetails = document.querySelector("#dish-details");

const dishButtons = document.querySelectorAll(".dish-open");

dishButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        const dishId = button.dataset.dish;

        const dish = dishes[dishId];

        if (!dish) return;

        dishDetails.innerHTML = `

            <div class="dish-detail-content">

                <span class="eyebrow">
                    CASA TOSCANA
                </span>

                <h2>${dish.name}</h2>

                <p class="dish-description">
                    ${dish.description}
                </p>

                <h3>Ingredientes</h3>

                <p class="dish-ingredients">
                    ${dish.ingredients}
                </p>

                <div class="dish-price">
                    ${dish.price}
                </div>

                <h3>Galería del plato</h3>

                <div class="dish-gallery">

                    ${dish.images.map(function (image) {

                        return `
                            <img
                                src="${image}"
                                alt="${dish.name}"
                                loading="lazy"
                            >
                        `;

                    }).join("")}

                </div>

            </div>

        `;

        dialog.showModal();

    });

});


// CERRAR LA VENTANA

const closeButton = document.querySelector("#dialog-close");

if (closeButton && dialog) {

    closeButton.addEventListener("click", function () {
        dialog.close();
    });

}

console.log("Casa Toscana está funcionando correctamente.");
