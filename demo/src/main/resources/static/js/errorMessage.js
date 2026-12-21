// function to display a notification message (success or error)
const body = document.body;
function showNotification(message, classe) {
    const notif = document.createElement("div");
    notif.textContent = message;
    notif.classList.add("notification");
    notif.classList.add(classe);
    body.appendChild(notif);
    setTimeout(() => notif.remove(), 2000);
}