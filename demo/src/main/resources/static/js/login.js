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
        const response = await apiFetch("/api/auth/login", "POST", data, "json");

        if (response.ok) {
            showNotification(response.result.message, "green");

            setTimeout(() => {
                if (response.result.role === "ROLE_ADMIN") {
                    window.location.href = "/admin";
                } else if (response.result.role === "ROLE_STUDENT") {
                    window.location.href = "/intranet";
                }
            }, 2000);
            
        } else {
            showNotification(response.result.message, "red");
        }
    } catch (error) {
        showNotification("Une erreur est survenue", "red");
    }

});