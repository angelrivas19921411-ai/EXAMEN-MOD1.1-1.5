document.addEventListener('DOMContentLoaded', () => {
    cargarCategorias();

    document.getElementById('categorias').addEventListener('change', (e) => {
        const categoriaSeleccionada = e.target.value;
        cargarRecetas(categoriaSeleccionada);
    });
});

function cargarCategorias() {
    const listaCategorias = document.getElementById('categorias');
    fetch('https://dummyjson.com/recipes/tags')
        .then(respuesta => respuesta.json())
        .then(categorias => {
            categorias.forEach(categoria => {
                listaCategorias.appendChild(
                    new Option(categoria, categoria)
                );
            });

            cargarRecetas(categorias[0]);
        });
}

function cargarRecetas(categoria) {
    const listaProductos = document.getElementById('listaProductos');
    fetch(`https://dummyjson.com/recipes/tag/${categoria}`)
        .then(respuesta => respuesta.json())
        .then(datos => {
            listaProductos.innerHTML = '';
            datos.recipes.forEach(receta => {
                const tarjetaReceta = document.createElement('div');
                tarjetaReceta.classList.add('fondo');
                tarjetaReceta.innerHTML = `
                    <div class="card">
                        <img
                            class="imagen"
                            src="${receta.image}"
                            alt="${receta.name}"
                        />
                        <h3 class="card-text-title">
                            ${receta.name}
                        </h3>
                        <p class="texto">
                            Cocina: ${receta.cuisine}
                        </p>
                        <div class="grid-2">
                            <h4 class="precio">
                                Dificultad: ${receta.difficulty}
                            </h4>
                            <button type="button" class="btn">
                                Ver receta
                            </button>
                        </div>
                    </div>
                `;
                tarjetaReceta.querySelector('.btn')
                    .addEventListener('click', () => {
                        mostrarReceta(receta);
                    });

                listaProductos.appendChild(tarjetaReceta);
            });
        });
}
function mostrarReceta(receta) {
    const listaRecetas = document.getElementById('listaRecetas');
    listaRecetas.innerHTML = `
        <div class="receta-completa">
            <h2>${receta.name}</h2>
            <img
                src="${receta.image}"
                alt="${receta.name}"
            >
            <p>
                <strong>Cocina:</strong> ${receta.cuisine}
            </p>
            <p>
                <strong>Dificultad:</strong> ${receta.difficulty}
            </p>
            <h3>Ingredientes</h3>
            <ul>
                ${receta.ingredients.map(ingrediente =>
                    `<li>${ingrediente}</li>`
                ).join('')}
            </ul>
            <h3>Instrucciones</h3>
            <ol>
                ${receta.instructions.map(paso =>
                    `<li>${paso}</li>`
                ).join('')}
            </ol>
        </div>
    `;
    listaRecetas.scrollIntoView({
        behavior: 'smooth'
    });
}