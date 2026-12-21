// variables for the login form
const formLogin = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');

// when the login form is submitted
formLogin.addEventListener("submit", async function(e) {
    e.preventDefault();

    // retrieval of entered data
    const data = {email: emailInput.value.trim(), password: passwordInput.value.trim()};

    try {
        // API call to send the data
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