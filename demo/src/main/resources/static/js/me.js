document.addEventListener("DOMContentLoaded", async function(e) {
    try {
        const response = await fetch("/api/students/me", {
            method: "GET",
            headers: {
                "Content-Type": "application/json"
            }
        });
        const student = await response.json();
        document.getElementById("firstName").textContent = student.first_name;
        document.getElementById("lastName").textContent = student.last_name;
        document.getElementById("email").textContent = student.email;
        document.getElementById("age").textContent = student.age;
    } catch (error) {
        console.error("Erreur lors de la récupération des informations du student connecté:", error);
    }
});