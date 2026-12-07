document.addEventListener("DOMContentLoaded", async () => {
  try {
    const response = await fetch("/api/students/all", {
      method: "GET",
      headers: {
        "Content-Type": "application/json"
      }
    });
    if (!response.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error("Échec de la requête :", error);
  }
});

