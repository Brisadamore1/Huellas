const urlApi = "https://huellas-75f4.restdb.io/rest/mascotas";

const appmascotas = {
    listarMascotas: () => {
        const contenedor = document.getElementById("contenedorMascotas");
        let contenidoHTML = `
            <h2 class="mt-4 mb-3">Mascotas en adopción</h2>
            <div class="row g-4" id="row-mascotas"></div>
        `;
        contenedor.innerHTML = contenidoHTML;

        const row = document.getElementById('row-mascotas');

        fetch(urlApi, {
            method: "GET",
            headers: {
                "x-apikey": "6845ba4768a57f6bc07b0ab4"
            }
        })
        .then(res => res.json())
        .then(mascotas => {

            if (!Array.isArray(mascotas) || mascotas.length === 0) {
                row.innerHTML = '<p>No hay mascotas para mostrar.</p>';
                return;
            }

            let cards = '';

            for (const m of mascotas) {

                const fotoUrl = m.portada_url && m.portada_url.trim() !== ""
                    ? m.portada_url
                    : "https://via.placeholder.com/600x300?text=Sin+imagen";

                const edad = m.edad || "-";
                const sexo = m.sexo || "-";
                const tamanio = m.tamanio || "-";

                cards += `
                    <div class="col-12 col-md-6 col-lg-4">
                        <div class="card h-100 shadow-sm">
                            <div class="position-relative">
                                <img src="${fotoUrl}" class="card-img-top" alt="${m.nombre}">
                            </div>

                            <div class="card-body d-flex flex-column">
                                <h5>${m.nombre || 'Sin nombre'}</h5>
                                <p class="card-text text-muted mb-1"><strong>Edad:</strong> ${edad}</p>
                                <p class="card-text text-muted mb-1"><strong>Sexo:</strong> ${sexo}</p>
                                <p class="card-text text-muted mb-3"><strong>Tamaño:</strong> ${tamanio}</p>

                                <div class="d-flex gap-2 mb-2">
                                    <a href="#" onclick="appmascotas.editarMascota('${m._id}')">Editar</a>
                                    <a href="#" onclick="appmascotas.eliminarMascota('${m._id}','${m.nombre}')">Eliminar</a>
                                </div>

                                <a href="#" class="btn btn-success mt-auto">Conocer más</a>
                            </div>
                        </div>
                    </div>
                `;
            }

            row.innerHTML = cards;
        })
        .catch(err => {
            console.error(err);
            row.innerHTML = '<p>Error al cargar mascotas.</p>';
        });
    },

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
                const urlDelete = `https://huellas-75f4.restdb.io/rest/mascotas/${idAEliminar}`;
                fetch(urlDelete, {
                    method: 'DELETE',
                    headers: {
                        "x-apikey": "6845ba4768a57f6bc07b0ab4"
                    }
                })
                .then(response => {
                    console.log(response);
                    return appmascotas.listarMascotas();
                }).then(response => {
                    Swal.fire(
                        'Eliminado!',
                        `${nombreABorrar} fue borrado satisfactoriamente.`,
                        'success'
                    )
                });
            }
        })
    },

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

        let urlApiGuardar = '';
        let metodoHttp = '';

        if (txtId.value === '') {
            urlApiGuardar = "https://huellas-75f4.restdb.io/rest/mascotas";
            metodoHttp = 'POST';
        } else {
            urlApiGuardar = `https://huellas-75f4.restdb.io/rest/mascotas/${txtId.value}`;
            metodoHttp = 'PUT';
        }

        const mascotaAGuardar = {
            "nombre": txtNombre.value,
            "especie": txtEspecie.value,
            "sexo": txtSexo.value,
            "descripcion": txtDescripcion.value,
            "edad": txtEdad.value,
            "tamanio": txtTamanio.value,
            "portada_url": txtPortadaUrl.value,
            "adoptado": chkAdoptado.checked,
            "urgente": chkUrgente.checked
        };

        console.log(mascotaAGuardar);

        fetch(urlApiGuardar, {
            method: metodoHttp,
            headers: {
                'Content-Type': 'application/json',
                'x-apikey': '6845ba4768a57f6bc07b0ab4'
            },
            body: JSON.stringify(mascotaAGuardar)
        })
        .then(response => {
            console.log(response);
            window.location.href = "index.html";
        })
        .catch(err => console.error(err));
    },

    editarMascota: (idMascotaAEditar) => {
        const urlEditarMascota = `https://huellas-75f4.restdb.io/rest/mascotas/${idMascotaAEditar}`;

        fetch(urlEditarMascota, {
            method: "GET",
            headers: {
                "x-apikey": "6845ba4768a57f6bc07b0ab4"
            }
        })
        .then(res => res.json())
        .then(mascota => {
            document.getElementById("txtId").value = mascota._id;
            document.getElementById("txtNombre").value = mascota.nombre;
            document.getElementById("txtEspecie").value = mascota.especie;
            document.getElementById("txtSexo").value = mascota.sexo;
            document.getElementById("txtDescripcion").value = mascota.descripcion || '';
            document.getElementById("txtEdad").value = mascota.edad || '';
            document.getElementById("txtTamanio").value = mascota.tamanio || '';
            document.getElementById("txtPortadaUrl").value = mascota.portada_url || '';
            document.getElementById("chkAdoptado").checked = mascota.adoptado || false;
            document.getElementById("chkUrgente").checked = mascota.urgente || false;

            const ventanaEditar = document.getElementById('agregarEditarModal');
            let ventana = new bootstrap.Modal(ventanaEditar);
            ventana.show();
        })
        .catch(err => console.error(err));
    }
};

document.addEventListener('DOMContentLoaded', () => appmascotas.listarMascotas());
