export function generateId() {
    return Date.now();
}
export function formatDate(params) {
    return new Date().toLocaleDateString('fr-FR');
}