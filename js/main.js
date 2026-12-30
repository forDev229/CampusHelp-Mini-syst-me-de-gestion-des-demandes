import {
    createRequest,
    getAllRequests,
    filterRequestsByCategory,
    updateRequestStatus,
    deleteRequest
} from './services/requestService.js';

import { createRequestCard } from './components/requestCard.js';

// Ciblage exact des éléments de ton index.html
const requestForm = document.getElementById('request-form');
const authorInput = document.getElementById('nom');
const titleInput = document.getElementById('titre');
const descriptionInput = document.getElementById('description');
const categorySelect = document.getElementById('categorie');

const categoryFilter = document.getElementById('category-filter');
const requestsContainer = document.getElementById('requests-list');
const detailsContainer = document.getElementById('request-details');

// Rafraîchit l'affichage en respectant le filtre sélectionné
function refreshDisplay() {
    const currentCategory = categoryFilter.value;
    const filteredRequests = filterRequestsByCategory(currentCategory);
    renderRequests(filteredRequests);
}

// Affiche la liste des cartes dans #requests-list
function renderRequests(requestsList) {
    requestsContainer.innerHTML = '';

    if (requestsList.length === 0) {
        const emptyMessage = document.createElement('p');
        emptyMessage.textContent = 'Aucune demande trouvée.';
        requestsContainer.append(emptyMessage);
        return;
    }

    requestsList.forEach(function (request) {
        const card = createRequestCard(request, {
            onStatusChange: function (id, newStatus) {
                updateRequestStatus(id, newStatus);
                refreshDisplay();
            },
            onDelete: function (id) {
                deleteRequest(id);
                detailsContainer.innerHTML = ''; // Vide les détails si la carte supprimée était affichée
                refreshDisplay();
            },
            onViewDetails: function (id) {
                const allRequests = getAllRequests();
                const foundRequest = allRequests.find((req) => req.id === id);

                if (foundRequest) {
                    detailsContainer.innerHTML = '';

                    const title = document.createElement('h3');
                    title.textContent = foundRequest.title;

                    const author = document.createElement('p');
                    author.textContent = `Demandeur : ${foundRequest.author || 'Anonyme'}`;

                    const meta = document.createElement('p');
                    meta.textContent = `Catégorie : ${foundRequest.category} | Statut : ${foundRequest.status} | Date : ${foundRequest.createdAt}`;

                    const description = document.createElement('p');
                    description.textContent = foundRequest.description;

                    detailsContainer.append(title, author, meta, description);
                }
            }
        });

        requestsContainer.append(card);
    });
}

// Soumission du formulaire
requestForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const author = authorInput.value.trim();
    const title = titleInput.value.trim();
    const description = descriptionInput.value.trim();
    const category = categorySelect.value;

    if (!author || !title || !description) return;

    // ⚠️ Pense à ajouter `author` dans createRequest(title, description, category, author) dans requestService.js !
    createRequest(title, description, category, author);
    requestForm.reset();
    refreshDisplay();
});

// Changement de filtre
categoryFilter.addEventListener('change', function () {
    refreshDisplay();
});

// Affichage initial au démarrage
renderRequests(getAllRequests());
