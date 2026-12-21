document.getElementById('logoutButton').addEventListener('click', async () => {
    try {
        const response = await apiFetch('/api/auth/logout', "POST");

        if (response.ok) {
            window.location.href = '/login';
        } else {
            alert('Échec lors de la déconnexion');
        }
    } catch(error) {
        alert("Une erreur lors de la déconnexion");
    }
});