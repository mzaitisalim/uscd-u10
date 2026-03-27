// Mot de passe admin (change-le si tu veux)
const ADMIN_PASSWORD = "uscd2024";

function checkAdmin() {
    const pass = prompt("Mot de passe admin :");
    if (pass !== ADMIN_PASSWORD) {
        alert("Accès refusé");
        return false;
    }
    return true;
}

function addPoint(tableId, playerIndex) {
    if (!checkAdmin()) return;

    const table = document.getElementById(tableId);
    if (!table) return;

    const row = table.rows[playerIndex + 1]; // +1 pour ignorer l'en-tête
    if (!row) return;

    const cell = row.cells[1];
    const current = parseInt(cell.innerText) || 0;
    cell.innerText = current + 1;
}
