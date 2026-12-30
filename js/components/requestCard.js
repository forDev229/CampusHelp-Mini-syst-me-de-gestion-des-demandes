export function createRequestCard(request, { onStatusChange, onDelete, onViewDetails }) {
    // 1. Création de l'enveloppe principale de la carte
    const card = document.createElement('article');
    card.className = 'request-card';

    // 2. Affichage des informations de la demande
    const titleEl = document.createElement('h3');
    titleEl.textContent = request.title;

    const categoryEl = document.createElement('span');
    categoryEl.className = 'request-category';
    categoryEl.textContent = request.category;

    const dateEl = document.createElement('span');
    dateEl.className = 'request-date';
    dateEl.textContent = request.createdAt;

    const statusBadge = document.createElement('span');
    statusBadge.className = 'request-status';
    statusBadge.textContent = request.status;

    // 3. Création du sélecteur de statut (<select>)
    const statusSelect = document.createElement('select');
    const statuses = ['En attente', 'En cours', 'Résolu'];

    statuses.forEach(function (status) {
        const option = document.createElement('option');
        option.value = status;
        option.textContent = status;
        option.className = 'status-option';

        // Pré-sélectionner le statut actuel de la demande
        if (status === request.status) {
            option.selected = true;
        }

        statusSelect.append(option);
    });

    // Réagir quand l'utilisateur choisit un autre statut
    statusSelect.addEventListener('change', function (event) {
        onStatusChange(request.id, event.target.value);
    });

    // 4. Création des boutons "Détails" et "Supprimer"
    const detailsBtn = document.createElement('button');
    detailsBtn.type = 'button';
    detailsBtn.textContent = 'Détails';
    detailsBtn.className = 'details-button';
    detailsBtn.addEventListener('click', function () {
        onViewDetails(request.id);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.textContent = 'Supprimer';
    deleteBtn.className = 'delete-button';
    deleteBtn.addEventListener('click', function () {
        onDelete(request.id);
    });

    // 5. Assemblage final dans la carte et retour
    card.append(
        titleEl,
        categoryEl,
        dateEl,
        statusBadge,
        statusSelect,
        detailsBtn,
        deleteBtn
    );

    return card;
}
