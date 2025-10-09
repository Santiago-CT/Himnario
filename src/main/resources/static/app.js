const datosCacheados = {
    himnos: null,
    coros: null
};

const libroEl = document.querySelector('.himnario-libro');
const listaContenidoEl = document.getElementById('lista-contenido');
const tituloEl = document.getElementById('contenido-titulo');
const letraEl = document.getElementById('contenido-letra');

const autorEl = document.createElement('p');
autorEl.className = 'contenido-autor';
document.getElementById('visor-contenido').insertBefore(autorEl, letraEl);

const tabHimnos = document.getElementById('tab-himnos');
const tabCoros = document.getElementById('tab-coros');

async function cargarIndice(tipo) {
    document.querySelectorAll('.tab-link').forEach(tab => tab.classList.remove('active'));
    if (tipo === 'himnos') {
        tabHimnos.classList.add('active');
    } else {
        tabCoros.classList.add('active');
    }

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

    datos.forEach(item => {
        const li = document.createElement('li');
        li.textContent = `${item.numero}. ${item.titulo}`;
        li.onclick = () => mostrarContenido(item);
        listaContenidoEl.appendChild(li);
    });
}

function mostrarContenido(item) {
    tituloEl.textContent = `${item.numero} - ${item.titulo}`;
    
    autorEl.textContent = item.autor || ''; 
    letraEl.textContent = item.letra;
    libroEl.classList.add('mostrando-visor');
}

function mostrarIndice() {
    libroEl.classList.remove('mostrando-visor');
}

document.addEventListener('DOMContentLoaded', () => {
    cargarIndice('himnos');
});