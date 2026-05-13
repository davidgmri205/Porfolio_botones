// 1. Seleccionamos todos los botones y todas las tarjetas de proyecto
const botones = document.querySelectorAll('.btn-filter');
const tarjetas = document.querySelectorAll('.project-card');

// 2. Función con nombre propio que contiene la lógica de filtrado
// Esta función decide qué tarjetas se ven y cuáles se ocultan
function aplicarFiltro(categoriaSeleccionada) {
    tarjetas.forEach(tarjeta => {
        // Leemos la categoría de la tarjeta desde el HTML (data-categoria)
        const categoriaTarjeta = tarjeta.dataset.categoria;

        // Lógica: Si es "todos" o la categoría coincide, se muestra. Si no, se oculta.
        if (categoriaSeleccionada === 'todos' || categoriaSeleccionada === categoriaTarjeta) {
            tarjeta.classList.remove('hidden'); // Quitamos la clase que oculta
        } else {
            tarjeta.classList.add('hidden');    // Añadimos la clase que oculta
        }
    });
}

// 3. Recorremos cada botón para asignarle el evento de clic
botones.forEach(boton => {
    boton.addEventListener('click', function() {
        
        // A. Gestionar el estado visual: Quitar "active" de todos y darlo al clicado
        botones.forEach(b => b.classList.remove('active'));
        this.classList.add('active');

        // B. Obtener la categoría del botón pulsado (desde su data-filter)
        const filtro = this.dataset.filter;

        // C. Ejecutar la función de filtrado
        aplicarFiltro(filtro);
    });
});