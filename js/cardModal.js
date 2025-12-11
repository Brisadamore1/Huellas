// Lógica para mostrar una card ampliada en un modal
function mostrarCardModal(cardData) {
    // Crear el modal si no existe
    let modal = document.getElementById('cardModal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'cardModal';
        modal.className = 'modal fade';
        modal.tabIndex = -1;
        modal.innerHTML = `
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content">
                    <div class="modal-header">
                        <h5 class="modal-title" id="cardModalLabel"></h5>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body" id="cardModalBody"></div>
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    }
    // Rellenar datos
    document.getElementById('cardModalLabel').textContent = cardData.nombre || 'Mascota';
    document.getElementById('cardModalBody').innerHTML = `
        <div class="card h-100 shadow-sm" style="max-width: 500px; margin: 0 auto;">
            <img src="${cardData.portada_url || 'https://via.placeholder.com/600x300?text=Sin+imagen'}" class="card-img-top" alt="${cardData.nombre}">
            <div class="card-body">
                <span class="estado-badge ${cardData.urgente ? 'badge-urgente' : cardData.adoptado ? 'badge-adoptado' : ''}">
                    ${cardData.urgente ? 'URGENTE' : cardData.adoptado ? 'ADOPTADO' : ''}
                </span>
                <span class="sexo-badge" style="float:right;">${cardData.sexo || '-'}</span>
                <h4 class="nombre-mascota mt-2 mb-2">${cardData.nombre || 'Sin nombre'}</h4>
                <p class="text-muted mb-1"><strong>Edad:</strong> ${cardData.edad || '-'}</p>
                <p class="text-muted mb-2"><strong>Tamaño:</strong> ${cardData.tamanio || '-'}</p>
                <p class="text-muted mb-2"><strong>Descripción:</strong> ${cardData.descripcion || '<span style=\'color:#b48a78\'>Sin descripción</span>'}</p>
                <button class="btn btn-conocer-mas w-100" id="btnCerrarCardModal">Menos información</button>
            </div>
        </div>
    `;
    // Mostrar el modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
    // Botón para cerrar
    document.getElementById('btnCerrarCardModal').onclick = () => bsModal.hide();
}
window.mostrarCardModal = mostrarCardModal;
