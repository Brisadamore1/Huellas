const urlApi = "https://huellas-75f4.restdb.io/rest/mascotas";
const API_KEY = "6845ba4768a57f6bc07b0ab4";

// APP PRINCIPAL

const appmascotas = {

    // LISTAR MASCOTAS (CON CACHE)
    listarMascotas: async () => {
        const CACHE_KEY = "mascotasCache";
        const CACHE_TIME = 5 * 60 * 1000; // 5 minutos
        const contenedor = document.getElementById("contenedorMascotas");
        contenedor.innerHTML = `
            <div class="adopcion-header mb-2">
                <h2 class="titulo-adopcion text-center">MASCOTAS EN ADOPCIÓN</h2>
            </div>
            <div class="d-flex justify-content-start mt-2 mb-3">
                <button class="btn-agregar-mascota" data-bs-toggle="modal" data-bs-target="#agregarEditarModal">
                    <span class="icono-mas">+</span> Agregar
                </button>
            </div>
            <div id="error-mascotas-msg" style="margin: 1.2rem auto 0 auto; color: #e53935; font-size: 1.15rem; font-family: 'Oswald', Arial, sans-serif; display: none; letter-spacing: 1px; font-weight: 700; text-align: center; max-width: 600px;"></div>
            <div class="row g-4" id="row-mascotas"></div>
        `;
        var row = document.getElementById("row-mascotas");

        // 1️⃣ Intentar cargar cache
        const cache = localStorage.getItem(CACHE_KEY);

        function filtrarMascotas(mascotas) {
            const filtro = window.filtroMascotas;
            if (!filtro || filtro === 'todos') return mascotas;
            if (filtro === 'Perro' || filtro === 'Gato') {
                return mascotas.filter(m => m.especie === filtro);
            }
            if (filtro === 'urgente') {
                return mascotas.filter(m => m.urgente);
            }
            if (filtro === 'adoptado') {
                return mascotas.filter(m => m.adoptado);
            }
            return mascotas;
        }

        if (cache) {
            const { data, timestamp } = JSON.parse(cache);
            if (Date.now() - timestamp < CACHE_TIME) {
                console.log("📦 Mostrando datos desde CACHE");
                renderMascotas(filtrarMascotas(data), row);
                return;
            }
        }

        // 2️⃣ Si no hay cache válido → consultar API
        console.log("🌐 Consultando RestDB.io...");

        fetch(urlApi, {
            method: "GET",
            headers: { "x-apikey": API_KEY }
        })
        .then(res => res.json())
        .then(mascotas => {
            const mascotasInvertidas = Array.isArray(mascotas) ? [...mascotas].reverse() : mascotas;
            localStorage.setItem(
                CACHE_KEY,
                JSON.stringify({ data: mascotasInvertidas, timestamp: Date.now() })
            );
            renderMascotas(filtrarMascotas(mascotasInvertidas), row);
        })
        .catch(err => {
            console.error("⚠️ Error al consultar API:", err);
            console.error("Error al cargar mascotas. Cargando cache si existe...");
            if (cache) {
                const { data } = JSON.parse(cache);
                renderMascotas(filtrarMascotas(data), row);
            }
        });
    },

    // -----------------------------------------------------------
    // ELIMINAR MASCOTA
    // -----------------------------------------------------------
    eliminarMascota: (idAEliminar, nombreABorrar) => {
        Swal.fire({
            title: `¿Está seguro que desea borrar a ${nombreABorrar}?`,
            text: "No podrás revertir esta operación",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#3085d6',
            cancelButtonColor: '#d33',
            cancelButtonText: 'Cancelar',
            confirmButtonText: 'Sí, quiero borrarlo!'
        }).then((result) => {
            if (result.isConfirmed) {
                const urlDelete = `${urlApi}/${idAEliminar}`;
                fetch(urlDelete, {
                    method: 'DELETE',
                    headers: { "x-apikey": API_KEY }
                })
                .then(() => {
                    // Al eliminar → limpiar cache
                    localStorage.removeItem("mascotasCache");
                    // Eliminar solo la card del DOM
                    const cardDiv = document.getElementById(`card-mascota-${idAEliminar}`);
                    if (cardDiv) {
                        cardDiv.parentNode.removeChild(cardDiv);
                    }
                    Swal.fire("Eliminado!", `${nombreABorrar} fue borrado.`, "success");
                });
            }
        });
    },

    // -----------------------------------------------------------
    // GUARDAR (POST/PUT)
    // -----------------------------------------------------------
    guardarMascota: () => {

        const txtId = document.getElementById("txtId");
        const txtNombre = document.getElementById("txtNombre");
        const txtEspecie = document.getElementById("txtEspecie");
        const txtSexo = document.getElementById("txtSexo");
        const txtDescripcion = document.getElementById("txtDescripcion");
        const txtEdad = document.getElementById("txtEdad");
        const txtTamanio = document.getElementById("txtTamanio");
        const txtPortadaUrl = document.getElementById("txtPortadaUrl");
        const chkAdoptado = document.getElementById("chkAdoptado");
        const chkUrgente = document.getElementById("chkUrgente");

        let url = urlApi;
        let method = "POST";

        if (txtId.value !== "") {
            url = `${urlApi}/${txtId.value}`;
            method = "PUT";
        }

        const mascota = {
            nombre: txtNombre.value,
            especie: txtEspecie.value,
            sexo: txtSexo.value,
            descripcion: txtDescripcion.value,
            edad: txtEdad.value,
            tamanio: txtTamanio.value,
            portada_url: txtPortadaUrl.value,
            adoptado: chkAdoptado.checked,
            urgente: chkUrgente.checked
        };

        fetch(url, {
            method,
            headers: {
                "Content-Type": "application/json",
                "x-apikey": API_KEY
            },
            body: JSON.stringify(mascota)
        })
        .then(res => res.json())
        .then(mascotaActualizada => {
            // Al editar o agregar → borrar cache
            localStorage.removeItem("mascotasCache");
            // Cerrar modal correctamente
            const modal = bootstrap.Modal.getInstance(document.getElementById("agregarEditarModal"));
            if (modal) modal.hide();
            // Limpiar formulario
            document.getElementById("agregarEditarForm").reset();
            // Mostrar mensaje de éxito
            Toastify({
                text: txtId.value === '' ? "¡Guardado exitosamente!" : "¡Editado exitosamente!",
                duration: 3000,
                gravity: 'bottom',
                position: 'right',
                style: {
                    background: '#28a745',
                    color: '#fff'
                }
            }).showToast();
            // Si es edición, actualizar solo la card
            if (txtId.value !== '') {
                renderMascotaIndividual(mascotaActualizada);
            } else {
                // Si es nueva, agregar la card al principio sin recargar toda la lista
                const row = document.getElementById("row-mascotas");
                if (row) {
                    // Crear el div de la card
                    const cardDiv = document.createElement("div");
                    cardDiv.className = "col-12 col-md-6 col-lg-4";
                    cardDiv.id = `card-mascota-${mascotaActualizada._id}`;
                    // Renderizar el contenido de la card
                    const foto = mascotaActualizada.portada_url?.trim() || "https://via.placeholder.com/600x300?text=Sin+imagen";
                    cardDiv.innerHTML = `
                        <div class="card h-100 shadow-sm position-relative">
                            <div class="sexo-badge position-absolute top-right">
                                ${mascotaActualizada.sexo || "-"}
                            </div>
                            <img src="${foto}" class="card-img-top" alt="${mascotaActualizada.nombre}">
                            <div class="card-body d-flex flex-column">
                                <div class="d-flex align-items-center mb-1">
                                    <span class="nombre-mascota flex-grow-1">${mascotaActualizada.nombre || "Sin nombre"}</span>
                                    <a href="#" onclick="appmascotas.editarMascota('${mascotaActualizada._id}')" class="ms-2 text-decoration-none text-primary" title="Editar"><i class="bi bi-pencil-square"></i></a>
                                    <a href="#" onclick="appmascotas.eliminarMascota('${mascotaActualizada._id}','${mascotaActualizada.nombre}')" class="ms-2 text-decoration-none text-danger" title="Eliminar"><i class="bi bi-trash"></i></a>
                                </div>
                                <p class="text-muted mb-1"><strong>Edad:</strong> ${mascotaActualizada.edad || "-"}</p>
                                <p class="text-muted mb-2"><strong>Tamaño:</strong> ${mascotaActualizada.tamanio || "-"}</p>
                                <div class="mt-auto">
                                    <a href="#" class="btn btn-conocer-mas w-100">Conocer más</a>
                                </div>
                            </div>
                        </div>
                    `;
                    // Insertar al principio
                    row.insertBefore(cardDiv, row.firstChild);
                }
            }
        });
    }

};

// -----------------------------------------------------------
// EDITAR MASCOTA (ABRIR MODAL Y CARGAR DATOS)
// -----------------------------------------------------------
async function editarMascota(id) {
    // Buscar la mascota en el cache o recargar si no existe
    let mascotas = [];
    const cache = localStorage.getItem("mascotasCache");
    if (cache) {
        const { data } = JSON.parse(cache);
        mascotas = data;
    }
    let mascota = mascotas.find(m => m._id === id);
    if (!mascota) {
        // Si no está en cache, buscar en la API
        try {
            const res = await fetch(`${urlApi}/${id}`, { headers: { "x-apikey": API_KEY } });
            mascota = await res.json();
        } catch (e) {
            console.error("No se pudo cargar la mascota para editar", e);
            return;
        }
    }
    // Cargar datos en el formulario
    document.getElementById("txtId").value = mascota._id || "";
    document.getElementById("txtNombre").value = mascota.nombre || "";
    document.getElementById("txtEspecie").value = mascota.especie || "";
    document.getElementById("txtSexo").value = mascota.sexo || "";
    document.getElementById("txtDescripcion").value = mascota.descripcion || "";
    document.getElementById("txtEdad").value = mascota.edad || "";
    document.getElementById("txtTamanio").value = mascota.tamanio || "";
    document.getElementById("txtPortadaUrl").value = mascota.portada_url || "";
    document.getElementById("chkAdoptado").checked = !!mascota.adoptado;
    document.getElementById("chkUrgente").checked = !!mascota.urgente;
    // Abrir el modal
    const modal = new bootstrap.Modal(document.getElementById("agregarEditarModal"));
    modal.show();
}
appmascotas.editarMascota = editarMascota;


// ----------------------------------------------------------------------
// RENDER DE TARJETAS (fuera del objeto principal)
// ----------------------------------------------------------------------

function renderMascotas(mascotas, row) {
    if (!Array.isArray(mascotas) || mascotas.length === 0) {
        row.innerHTML = "<p>No hay mascotas para mostrar.</p>";
        return;
    }
    let cards = "";
    for (const m of mascotas) {
        const foto = m.portada_url?.trim() || "https://via.placeholder.com/600x300?text=Sin+imagen";
        let badge = "";
        if (m.urgente) {
            badge = `<div class="estado-badge badge-urgente">URGENTE</div>`;
        } else if (m.adoptado) {
            badge = `<div class="estado-badge badge-adoptado">ADOPTADO</div>`;
        }
        cards += `
            <div class="col-12 col-md-6 col-lg-4" id="card-mascota-${m._id}">
                <div class="card h-100 shadow-sm position-relative">
                    ${badge}
                    <div class="sexo-badge position-absolute" style="top: 12px; right: 12px;">
                        ${m.sexo || "-"}
                    </div>
                    <img src="${foto}" class="card-img-top" alt="${m.nombre}">
                    <div class="card-body d-flex flex-column">
                        <div class="d-flex align-items-center mb-1">
                            <span class="nombre-mascota flex-grow-1">${m.nombre || "Sin nombre"}</span>
                            <a href="#" onclick="appmascotas.editarMascota('${m._id}')" class="ms-2 text-decoration-none text-primary" title="Editar"><i class="bi bi-pencil-square"></i></a>
                            <a href="#" onclick="appmascotas.eliminarMascota('${m._id}','${m.nombre}')" class="ms-2 text-decoration-none text-danger" title="Eliminar"><i class="bi bi-trash"></i></a>
                        </div>
                        <p class="text-muted mb-1"><strong>Edad:</strong> ${m.edad || "-"}</p>
                        <p class="text-muted mb-2"><strong>Tamaño:</strong> ${m.tamanio || "-"}</p>
                        <div class="descripcion-mascota mt-2" id="descripcion-${m._id}" style="display:none;"></div>
                        <div class="mt-auto">
                            <a href="#" class="btn btn-conocer-mas w-100" id="btn-conocer-${m._id}" onclick="appmascotas.toggleDescripcion('${m._id}', '${(m.descripcion || '').replace(/'/g, "\\'").replace(/"/g, '\\"')}')">Conocer más</a>
                        </div>
                    </div>
                </div>
            </div>
        `;
    // Mostrar/ocultar descripción en la card
    appmascotas.toggleDescripcion = function(id, descripcion) {
        // Ocultar todas las descripciones y resetear todos los botones
        document.querySelectorAll('.descripcion-mascota').forEach(div => {
            if (div.id !== `descripcion-${id}`) {
                div.style.display = 'none';
                div.innerHTML = '';
            }
        });
        document.querySelectorAll('.btn-conocer-mas').forEach(btn => {
            if (btn.id !== `btn-conocer-${id}`) {
                btn.textContent = 'Conocer más';
            }
        });

        const descDiv = document.getElementById(`descripcion-${id}`);
        const btn = document.getElementById(`btn-conocer-${id}`);
        if (!descDiv || !btn) return;
        if (descDiv.style.display === "none" || descDiv.style.display === "") {
            descDiv.innerHTML = `<p class='text-muted mb-2'><strong>Descripción:</strong> ${descripcion && descripcion.trim() ? descripcion : '<span style=\'color:#b48a78\'>Sin descripción</span>'}</p>`;
            descDiv.style.display = "block";
            btn.textContent = "Ocultar información";
        } else {
            descDiv.style.display = "none";
            descDiv.innerHTML = "";
            btn.textContent = "Conocer más";
        }
    };
    }
    row.innerHTML = cards;
}

// Renderiza solo una card (edición)
function renderMascotaIndividual(m) {
    const row = document.getElementById("row-mascotas");
    if (!row) return;
    const foto = m.portada_url?.trim() || "https://via.placeholder.com/600x300?text=Sin+imagen";
    let badge = "";
    if (m.urgente) {
        badge = `<div class=\"estado-badge badge-urgente\">URGENTE</div>`;
    } else if (m.adoptado) {
        badge = `<div class=\"estado-badge badge-adoptado\">ADOPTADO</div>`;
    }
    const cardHtml = `
        <div class=\"card h-100 shadow-sm position-relative\">\n\
            ${badge}
            <div class=\"sexo-badge position-absolute\" style=\"top: 12px; right: 12px;\">\n\
                ${m.sexo || "-"}\n\
            </div>\n\
            <img src=\"${foto}\" class=\"card-img-top\" alt=\"${m.nombre}\">\n\
            <div class=\"card-body d-flex flex-column\">\n\
                <div class=\"d-flex align-items-center mb-1\">\n\
                    <span class=\"nombre-mascota flex-grow-1\">${m.nombre || "Sin nombre"}</span>\n\
                    <a href=\"#\" onclick=\"appmascotas.editarMascota('${m._id}')\" class=\"ms-2 text-decoration-none text-primary\" title=\"Editar\"><i class=\"bi bi-pencil-square\"></i></a>\n\
                    <a href=\"#\" onclick=\"appmascotas.eliminarMascota('${m._id}','${m.nombre}')\" class=\"ms-2 text-decoration-none text-danger\" title=\"Eliminar\"><i class=\"bi bi-trash\"></i></a>\n\
                </div>\n\
                <p class=\"text-muted mb-1\"><strong>Edad:</strong> ${m.edad || "-"}</p>\n\
                <p class=\"text-muted mb-2\"><strong>Tamaño:</strong> ${m.tamanio || "-"}</p>\n\
                <div class=\"mt-auto\">\n\
                    <a href=\"#\" class=\"btn btn-conocer-mas w-100\">Conocer más</a>\n\
                </div>\n\
            </div>\n\
        </div>\n\
    `;
    const cardDiv = document.getElementById(`card-mascota-${m._id}`);
    if (cardDiv) {
        cardDiv.innerHTML = cardHtml;
    }
}

// ----------------------------------------------------------------------
// INICIAR AUTOMÁTICAMENTE
// ----------------------------------------------------------------------
window.appmascotas = appmascotas;
document.addEventListener("DOMContentLoaded", () => appmascotas.listarMascotas());
