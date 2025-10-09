const datosCacheados = {
    himnos: null,
    coros: null
};

// --- INICIO: NUEVAS VARIABLES ---
// Para guardar el estado actual de lo que se está viendo
let estadoActual = {
    tipo: 'himnos', // 'himnos' o 'coros'
    indice: -1      // El índice del himno/coro en la lista actual
};

// Para detectar el gesto de deslizar
let touchStartX = 0;
let touchEndX = 0;
// --- FIN: NUEVAS VARIABLES ---

const libroEl = document.querySelector('.himnario-libro');
const listaContenidoEl = document.getElementById('lista-contenido');
const tituloEl = document.getElementById('contenido-titulo');
const letraEl = document.getElementById('contenido-letra');
const autorEl = document.createElement('p');
autorEl.className = 'contenido-autor';
document.getElementById('visor-contenido').insertBefore(autorEl, letraEl);

const tabHimnos = document.getElementById('tab-himnos');
const tabCoros = document.getElementById('tab-coros');
const panelVisor = document.querySelector('.panel-visor');

async function cargarIndice(tipo) {
    document.querySelectorAll('.tab-link').forEach(tab => tab.classList.remove('active'));
    if (tipo === 'himnos') {
        tabHimnos.classList.add('active');
    } else {
        tabCoros.classList.add('active');
    }
    
    estadoActual.tipo = tipo; // Actualizamos el tipo de contenido activo

    if (!datosCacheados[tipo]) {
        try {
            const response = await fetch(`/api/contenido/${tipo}`);
            if (!response.ok) throw new Error('Error al cargar los datos');
            datosCacheados[tipo] = await response.json();
        } catch (error) {
            listaContenidoEl.innerHTML = `<li>Error al conectar con el servidor.</li>`;
            return;
        }
    }

    const datos = datosCacheados[tipo];
    listaContenidoEl.innerHTML = '';
    
    if (datos.length === 0) {
        listaContenidoEl.innerHTML = `<li>No hay contenido disponible.</li>`;
        return;
    }

    datos.forEach((item, index) => { // Añadimos 'index' para saber la posición
        const li = document.createElement('li');
        li.textContent = `${item.numero}. ${item.titulo}`;
        // CAMBIO: Ahora pasamos el índice y el tipo al hacer clic
        li.onclick = () => mostrarContenido(item, index, tipo);
        listaContenidoEl.appendChild(li);
    });
}

function mostrarContenido(item, index, tipo) {
    tituloEl.textContent = `${item.numero} - ${item.titulo}`;
    autorEl.textContent = item.autor || '';
    letraEl.textContent = item.letra;
    
    // CAMBIO: Guardamos el estado actual
    estadoActual.indice = index;
    estadoActual.tipo = tipo;
    
    libroEl.classList.add('mostrando-visor');
}

function mostrarIndice() {
    libroEl.classList.remove('mostrando-visor');
}


// --- INICIO: NUEVAS FUNCIONES DE NAVEGACIÓN ---
function mostrarSiguiente() {
    const listaActual = datosCacheados[estadoActual.tipo];
    if (estadoActual.indice < listaActual.length - 1) {
        const nuevoIndice = estadoActual.indice + 1;
        const siguienteItem = listaActual[nuevoIndice];
        mostrarContenido(siguienteItem, nuevoIndice, estadoActual.tipo);
    }
}

function mostrarAnterior() {
    const listaActual = datosCacheados[estadoActual.tipo];
    if (estadoActual.indice > 0) {
        const nuevoIndice = estadoActual.indice - 1;
        const anteriorItem = listaActual[nuevoIndice];
        mostrarContenido(anteriorItem, nuevoIndice, estadoActual.tipo);
    }
}

function manejarGesto() {
    const diferencia = touchStartX - touchEndX;
    // Un umbral de 50px para considerar un swipe
    if (diferencia > 50) {
        // Deslizar hacia la izquierda -> mostrar siguiente
        mostrarSiguiente();
    }
    if (diferencia < -50) {
        // Deslizar hacia la derecha -> mostrar anterior
        mostrarAnterior();
    }
}

// Eventos para detectar el toque en el panel visor
panelVisor.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

panelVisor.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    manejarGesto();
}, { passive: true });
// --- FIN: NUEVAS FUNCIONES DE NAVEGACIÓN ---


document.addEventListener('DOMContentLoaded', () => {
    cargarIndice('himnos');
});