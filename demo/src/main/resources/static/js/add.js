// Variables pour les champs du formulaire
const formRegister = document.getElementById('registerForm');
const firstnameInput = document.getElementById('firstname');
const lastnameInput = document.getElementById('lastname');
const ageInput = document.getElementById('age');
const emailInput = document.getElementById('email');


formRegister.addEventListener("submit", async function(e) {
    e.preventDefault();

    // Si les données sont correctes, on peut les stocker
    const data = {first_name: firstnameInput.value.trim(), last_name: lastnameInput.value.trim(), age: Number(ageInput.value), email: emailInput.value.trim(), password: String(firstnameInput.value.trim().toLowerCase() + lastnameInput.value.trim().toLowerCase()) + "123"};
    try {
        // Appel API et envoi des données
        const response = await fetch("/api/students/add", {
        method: "POST",
        credentials: 'same-origin',
        headers: {
            "Content-Type": "application/json",
            [header]: token
        },
        body: JSON.stringify(data)
        });

        if (response.ok) {
            showNotification(response, "green");
            setTimeout(() => {
                window.location.href = "/admin";
            }, 2000);
        } else {
            const error = await response.text();
            showNotification(error, "red");
        }
    } catch (error) {
        showNotification(error, "red");
    }

});