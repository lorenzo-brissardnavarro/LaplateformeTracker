document.addEventListener("DOMContentLoaded", async function(e) {
    try {
        const response = await fetch("/api/students/me", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });
        const student = await response.json();
        console.log(student);
    } catch (error) {
        console.error("Erreur lors de la récupération des informations du student connecté:", error);
    }
});