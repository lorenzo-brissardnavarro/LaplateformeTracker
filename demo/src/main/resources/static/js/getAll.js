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

    const tbody = document.getElementById("textTab");

    data.forEach((student) => {
        const tr = document.createElement("tr");

        const tdNom = document.createElement("td");
        tdNom.textContent = student.last_name;

        const tdPrenom = document.createElement("td");
        tdPrenom.textContent = student.first_name;

        tr.append(tdNom, tdPrenom);
        tbody.appendChild(tr);
    });

  } catch (error) {
    console.error("Échec de la requête :", error);
  }
});

