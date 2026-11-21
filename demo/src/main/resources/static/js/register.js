// Variables pour les champs du formulaire
const formRegister = document.getElementById('registerForm');
const firstnameInput = document.getElementById('firstname');
const lastnameInput = document.getElementById('lastname');
const ageInput = document.getElementById('age');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');


formRegister.addEventListener("submit", async function(e) {
    e.preventDefault();

    console.log("Événement submit détecté !");

    // Si les données sont correctes, on peut les stocker
    const data = {first_name: firstnameInput.value.trim(), last_name: lastnameInput.value.trim(), age: Number(ageInput.value), email: emailInput.value.trim(), password: passwordInput.value.trim()};

    console.log("Données envoyées :", data);
    try {
        // Appel API et envoi des données
        const response = await fetch("/api/auth/register", {
        method: "POST",
        credentials: 'same-origin',
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
        });

        if (response.ok) {
            window.location.href = "/login";
        } else {
            const error = await response.text();
            alert(error);
        }
    } catch (error) {
        console.error(error);
    }

});