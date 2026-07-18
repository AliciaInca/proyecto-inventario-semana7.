let inventario = [
    { nombre: "Gomitas Sottcor", descripcion: "Suplemento vitamínico diario", categoria: "Suplementos" }
];

const formulario = document.getElementById('formularioRegistro');
const listaElementos = document.getElementById('listaElementos');
const mensajeAlerta = document.getElementById('mensajeAlerta');

// Función principal para dibujar los datos
function renderizar() {
    listaElementos.innerHTML = '';
    inventario.forEach((prod, index) => {
        const li = document.createElement('li');
        li.className = 'list-group-item d-flex justify-content-between align-items-center';
        li.innerHTML = `
            <div><strong>${prod.nombre}</strong><br><small>${prod.descripcion}</small></div>
            <span class="badge bg-primary">${prod.categoria}</span>
            <button class="btn btn-danger btn-sm" onclick="eliminar(${index})">Eliminar</button>
        `;
        listaElementos.appendChild(li);
    });
}

function eliminar(index) {
    inventario.splice(index, 1);
    renderizar();
}

formulario.addEventListener('submit', (e) => {
    e.preventDefault();
    const nombre = document.getElementById('nombre');
    const desc = document.getElementById('descripcion');
    const cat = document.getElementById('categoria');

    // Validaciones Semana 6
    const esValido = nombre.value.length >= 3 && desc.value.length >= 10 && cat.value !== '';
    
    if (!esValido) {
        mensajeAlerta.textContent = "Error: Verifica los campos";
        mensajeAlerta.className = "alert alert-danger";
        return;
    }

    // Agregar al arreglo
    inventario.push({ nombre: nombre.value, descripcion: desc.value, categoria: cat.value });
    renderizar();
    formulario.reset();
});

renderizar();