const token = document.querySelector('meta[name="_csrf"]')?.getAttribute('content');
const header = document.querySelector('meta[name="_csrf_header"]')?.getAttribute('content');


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

        const result = await response.text();

        if (response.ok) {
            showNotification(result, "green");
            setTimeout(() => {
                window.location.href = "/admin";
            }, 2000);
        } else {
            const error = JSON.parse(result);
            showNotification(error.message, "red");
        }
    } catch (error) {
        showNotification("Une erreur est survenue lors de la création", "red");
    }

});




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
        const inputNom = document.createElement("input");
        inputNom.type = "text";
        inputNom.name = "last_name";
        inputNom.value = student.last_name;
        inputNom.innerText = student.last_name;
        tdNom.appendChild(inputNom);

        const tdPrenom = document.createElement("td");
        const inputPrenom = document.createElement("input");
        inputPrenom.type = "text";
        inputPrenom.name = "first_name";
        inputPrenom.value = student.first_name;
        inputPrenom.innerText = student.first_name;
        tdPrenom.appendChild(inputPrenom);

        const tdAge = document.createElement("td");
        const inputAge = document.createElement("input");
        inputAge.type = "number";
        inputAge.name = "age";
        inputAge.value = student.age;
        inputAge.innerText = student.age;
        tdAge.appendChild(inputAge);

        const tdEmail = document.createElement("td");
        const inputEmail = document.createElement("input");
        inputEmail.type = "email";
        inputEmail.name = "email";
        inputEmail.value = student.email;
        inputEmail.innerText = student.email;
        tdEmail.appendChild(inputEmail);

        const tdActions = document.createElement("td");
        const BtnNotes = document.createElement("button");
        BtnNotes.classList.add("btn", "btn-primary");
        BtnNotes.textContent = "Afficher les notes";
        tdActions.appendChild(BtnNotes);
        BtnNotes.addEventListener("click", function(e) {
            e.preventDefault();
            window.location.href = `grades?studentId=${student.id}`;
        });

        const BtnPut = document.createElement("button");
        BtnPut.classList.add("btn", "btn-secondary");
        BtnPut.textContent = "Modifier";
        tdActions.appendChild(BtnPut);
        BtnPut.addEventListener("click", async function(e) {
            e.preventDefault();
            const data = {first_name: inputPrenom.value.trim(), last_name: inputNom.value.trim(), age: Number(inputAge.value), email: inputEmail.value.trim()};
            try {
                const response = await fetch(`/api/students/update/${student.id}`, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        [header]: token
                    },
                    body: JSON.stringify(data)
                });
            
                const result = await response.text();

                if (!response.ok) {
                    const error = await JSON.parse(result);
                    showNotification(error.message, "red");
                } else {
                    showNotification(result, "green");
                }
            } catch (error) {
                showNotification("Echec de la mise à jour", "red");
            }
        })


        const BtnDelete = document.createElement("button");
        BtnDelete.textContent = "Supprimer";
        BtnDelete.classList.add("btn", "btn-danger");
        tdActions.appendChild(BtnDelete);
        BtnDelete.addEventListener("click", async function(e) {
            e.preventDefault();
            try {
                const response = await fetch(`/api/students/delete/${student.id}`, {
                    method: "DELETE",
                    headers: {
                        [header]: token
                    }
                });
                const result = await response.text();
                if (!response.ok) {
                    const error = await JSON.parse(result);
                    showNotification(error.message, "red");
                } else {
                    showNotification(result, "green");
                    tr.remove();
                }
            } catch (error) {
                showNotification("Echec de la suppression", "red");
            }
        });

        const div = document.createElement("div");
        div.classList.add("btn-group");
        div.appendChild(BtnNotes);
        div.appendChild(BtnPut);
        div.appendChild(BtnDelete);
        tdActions.appendChild(div);
        tr.append(tdNom, tdPrenom, tdAge, tdEmail, tdActions);
        tbody.appendChild(tr);
        document.getElementById("tab").appendChild(tbody);
    });

  } catch (error) {
    showNotification("Echec de la requête", "red");
  }
});

