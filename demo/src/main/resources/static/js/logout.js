document.getElementById('logoutButton').addEventListener('click', async () => {
    const response = await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
    });

    if (response.ok) {
        window.location.href = '/login';
    } else {
        alert('Échec lors de la déconnexion');
    }
});