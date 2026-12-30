const CLE_STK = "campus_help_requests";
export function getRequests() {
    const donneesBrutes = localStorage.getItem(CLE_STK);
    if (donneesBrutes== null) {
        return [];
    } else {
         return JSON.parse(donneesBrutes);
    }
}

export function setRequests(demandes) {
    const donneesTexte = JSON.stringify(demandes);
    localStorage.setItem(CLE_STK, donneesTexte);
}