import { getRequests, setRequests } from "../data/storage.js";
import { generateId, formatDate } from "../utils/helpers.js";

export function createRequest(title, description, category, author = "Anonyme") {
    const requests = getRequests();
    const newRequest = {
        id: generateId(),
        title: title,
        description: description,
        category: category,
        author: author,
        status: "En attente",
        createdAt: formatDate()
    };
    requests.push(newRequest);
    setRequests(requests);
    return newRequest;
}

export function getAllRequests() {
    return getRequests();
}

export function filterRequestsByCategory(category) {
    const requestsBeFiltered = getAllRequests();
    if (category === "Toutes" || category === "") {
        return requestsBeFiltered;
    } else {
        const requestFiltered = requestsBeFiltered.filter(function (requestBeFiltered) {
            return requestBeFiltered.category === category;
        });
        return requestFiltered;
    }
}

export function updateRequestStatus(id, newStatus) {
    const requestsToUpdate = getAllRequests();
    const requestsUpdate = requestsToUpdate.find(function (requestUpdate) {
        return requestUpdate.id === id;
    });
    if (requestsUpdate) {
        requestsUpdate.status = newStatus;
        setRequests(requestsToUpdate);
    }
    return requestsToUpdate;
}

export function deleteRequest(id) {
    const requestsBeDelete = getAllRequests();
    const requestDelete = requestsBeDelete.filter(function (requestToDelete) {
        return requestToDelete.id !== id;
    });
    setRequests(requestDelete);
    return requestDelete;
}
