const datosCacheados = {
    himnos: null,
    coros: null,
    busqueda: null
};

let estadoActual = {
    tipo: 'himnos',
    indice: -1,
    busquedaActiva: false
};

// Variable para recordar la última pestaña activa (Himnos o Coros)
let ultimoTabActivo = 'himnos';
let touchStartX = 0;
let touchEndX = 0;
let tamanoLetra = 1.1;
let searchTimeout;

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
const campoBusqueda = document.getElementById('campo-busqueda');
const btnAumentar = document.getElementById('btn-aumentar');
const btnReducir = document.getElementById('btn-reducir');

async function cargarIndice(tipo) {
    estadoActual.busquedaActiva = false;
    ultimoTabActivo = tipo; // Guardamos la pestaña activa
    campoBusqueda.value = '';
    document.querySelectorAll('.tab-link').forEach(tab => tab.classList.remove('active'));
    if (tipo === 'himnos') {
        tabHimnos.classList.add('active');
    } else {
        tabCoros.classList.add('active');
    }
    
    estadoActual.tipo = tipo;

    if (!datosCacheados[tipo]) {
        try {
            const response = await fetch(`/api/contenido/${tipo}`);
            if (!response.ok) throw new Error('Error al cargar los datos');
            datosCacheados[tipo] = await response.json();
        } catch (error) {
            console.error('Fallo al cargar índice:', error);
            actualizarListaResultados([], 'Error al conectar con el servidor.');
            return;
        }
    }
    actualizarListaResultados(datosCacheados[tipo]);
}

function actualizarListaResultados(lista, mensajeVacio = 'No hay contenido disponible.') {
    listaContenidoEl.innerHTML = '';
    if (!lista || lista.length === 0) {
        listaContenidoEl.innerHTML = `<li>${mensajeVacio}</li>`;
        return;
    }

    lista.forEach((item, index) => {
        const li = document.createElement('li');
        const tipoLabel = estadoActual.busquedaActiva ? ` (${item.tipo === 'HIMNO' ? 'H' : 'C'})` : '';
        li.textContent = `${item.numero}. ${item.titulo}${tipoLabel}`;
        li.onclick = () => mostrarContenido(item, index, item.tipo.toLowerCase() + 's');
        listaContenidoEl.appendChild(li);
    });
}


function mostrarContenido(item, index, tipo) {
    tituloEl.textContent = `${item.numero} - ${item.titulo}`;
    autorEl.textContent = item.autor || '';
    letraEl.textContent = item.letra;
    
    estadoActual.indice = index;
    estadoActual.tipo = tipo;
    
    libroEl.classList.add('mostrando-visor');
}

function mostrarIndice() {
    libroEl.classList.remove('mostrando-visor');
}

function mostrarSiguiente() {
    const listaActual = estadoActual.busquedaActiva ? datosCacheados.busqueda : datosCacheados[estadoActual.tipo];
    if (!listaActual) return;
    if (estadoActual.indice < listaActual.length - 1) {
        const nuevoIndice = estadoActual.indice + 1;
        const siguienteItem = listaActual[nuevoIndice];
        mostrarContenido(siguienteItem, nuevoIndice, siguienteItem.tipo.toLowerCase() + 's');
    }
}

function mostrarAnterior() {
    const listaActual = estadoActual.busquedaActiva ? datosCacheados.busqueda : datosCacheados[estadoActual.tipo];
    if (!listaActual) return;
    if (estadoActual.indice > 0) {
        const nuevoIndice = estadoActual.indice - 1;
        const anteriorItem = listaActual[nuevoIndice];
        mostrarContenido(anteriorItem, nuevoIndice, anteriorItem.tipo.toLowerCase() + 's');
    }
}

function manejarGesto() {
    const diferencia = touchStartX - touchEndX;
    if (diferencia > 50) mostrarSiguiente();
    if (diferencia < -50) mostrarAnterior();
}

panelVisor.addEventListener('touchstart', e => {
    touchStartX = e.changedTouches[0].screenX;
}, { passive: true });

panelVisor.addEventListener('touchend', e => {
    touchEndX = e.changedTouches[0].screenX;
    manejarGesto();
}, { passive: true });

// --- Lógica de Búsqueda (Corregida y más robusta) ---
campoBusqueda.addEventListener('input', (e) => {
    clearTimeout(searchTimeout);
    const termino = e.target.value.trim();

    if (termino.length > 2) {
        searchTimeout = setTimeout(async () => {
            estadoActual.busquedaActiva = true;
            try {
                console.log(`Buscando término: "${termino}"`);
                const response = await fetch(`/api/contenido/buscar?termino=${encodeURIComponent(termino)}`);
                
                if (!response.ok) {
                    throw new Error(`Error del servidor: ${response.status}`);
                }
                
                datosCacheados.busqueda = await response.json();
                console.log('Resultados encontrados:', datosCacheados.busqueda.length);
                actualizarListaResultados(datosCacheados.busqueda, 'No se encontraron resultados.');
            } catch (error) {
                console.error("Error en la búsqueda:", error);
                actualizarListaResultados([], 'Error en la búsqueda.');
            }
        }, 300);
    } else {
        if (estadoActual.busquedaActiva) {
            cargarIndice(ultimoTabActivo);
        }
    }
});

// --- Lógica de Tamaño de Letra ---
function actualizarTamanoLetra() {
    letraEl.style.fontSize = `${tamanoLetra}em`;
    autorEl.style.fontSize = `${tamanoLetra * 0.8}em`;
}

btnAumentar.addEventListener('click', () => {
    if (tamanoLetra < 2.5) {
        tamanoLetra += 0.1;
        actualizarTamanoLetra();
    }
});

btnReducir.addEventListener('click', () => {
    if (tamanoLetra > 0.7) {
        tamanoLetra -= 0.1;
        actualizarTamanoLetra();
    }
});

document.addEventListener('DOMContentLoaded', () => {
    actualizarTamanoLetra();
    cargarIndice('himnos');
});

