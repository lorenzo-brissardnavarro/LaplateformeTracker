// Variables pour les champs du formulaire
const formLogin = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');


formLogin.addEventListener("submit", async function(e) {
    e.preventDefault();

    // Si les données sont correctes, on peut les stocker
    const data = {email: emailInput.value.trim(), password: passwordInput.value.trim()};

    try {
        // Appel API et envoi des données
        const response = await fetch("/api/auth/login", {
        method: "POST",
        credentials: 'same-origin',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
        });

        const jsonResponse = await response.json();
        if (response.ok) {
            showNotification(jsonResponse.message, "green");

            setTimeout(() => {
                if (jsonResponse.role === "ROLE_ADMIN") {
                    window.location.href = "/admin";
                } else if (jsonResponse.role === "ROLE_STUDENT") {
                    window.location.href = "/intranet";
                }
            }, 2000);
            
        } else {
            showNotification(jsonResponse.message, "red");
        }
    } catch (error) {
        showNotification("Une erreur est survenue", "red");
    }

});