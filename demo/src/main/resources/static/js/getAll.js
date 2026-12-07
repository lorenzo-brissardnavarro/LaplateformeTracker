const token = document.querySelector('meta[name="_csrf"]')?.getAttribute('content');
const header = document.querySelector('meta[name="_csrf_header"]')?.getAttribute('content');

document.addEventListener("DOMContentLoaded", async function(e) {
  try {
    const response = await fetch("/api/students/all", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        [header]: token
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

        const BtnDelete = document.createElement("button");
        BtnDelete.textContent = "Supprimer";
        BtnDelete.addEventListener("click", async function(e) {
            try {
                const response = await fetch(`/api/students/delete/${student.id}`, {
                    method: "DELETE",
                    headers: {
                        [header]: token
                    }
                });
                if (!response.ok) {
                    throw new Error(`Erreur HTTP : ${response.status}`);
                }
                tr.remove();
            } catch (error) {
                console.error("Échec de la suppression :", error);
            }
        });

        tr.append(tdNom, tdPrenom, BtnDelete);
        tbody.appendChild(tr);
    });

  } catch (error) {
    console.error("Échec de la requête :", error);
  }
});

