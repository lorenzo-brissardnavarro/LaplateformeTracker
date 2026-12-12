const parameters = new URLSearchParams(window.location.search);
const studentId = parameters.get("studentId");

const token = document.querySelector('meta[name="_csrf"]')?.getAttribute('content');
const header = document.querySelector('meta[name="_csrf_header"]')?.getAttribute('content');

// Variables pour les champs du formulaire
const addGradeForm = document.getElementById('addGradeForm');
const subjectInput = document.getElementById('subject');
const valueInput = document.getElementById('value');


addGradeForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    // Si les données sont correctes, on peut les stocker
    const data = {subject: subjectInput.value.trim(), value: parseFloat(valueInput.value), student_id: Number(studentId)};
    try {
        // Appel API et envoi des données
        const response = await fetch("/api/grades/add", {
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
                window.location.href = "/grades?studentId=" + studentId;
            }, 2000);
        } else {
            const error = await JSON.parse(result);
            showNotification(error.message, "red");
        }
    } catch (error) {
        showNotification("Une erreur est survenue lors de la création", "red");
    }

});



document.addEventListener("DOMContentLoaded", async function(e) {
  try {
    const [responseGrades, responseAVG] = await Promise.all([
        fetch("/api/grades/" + studentId, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                [header]: token
            }
        }),
        fetch("/api/grades/" + studentId + "/avg", {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
                [header]: token
            }
        }),
    ]);
    
    if (!responseGrades.ok || !responseAVG.ok) {
      throw new Error(`Erreur HTTP : ${response.status}`);
    }
    const data = await responseGrades.json();
    const avg = await responseAVG.json();

    if(avg !== 0.0) {
        const avgText = document.createElement("p");
        avgText.textContent = "Moyenne générale de " + avg + " / 20";
        avgText.classList.add("grade");
        document.getElementById("putForm").after(avgText);
    }
    

    if (data.length === 0) {
        const text = document.createElement("p");
        text.textContent = "Aucune note disponible.";
        document.getElementById("putForm").replaceWith(text);
    } else {

        const tbody = document.getElementById("textTab");

        data.forEach((grade) => {
            const tr = document.createElement("tr");

            const tdSubject = document.createElement("td");
            const inputSubject = document.createElement("input");
            inputSubject.type = "text";
            inputSubject.name = "subject";
            inputSubject.value = grade.subject;
            inputSubject.innerText = grade.subject;
            tdSubject.appendChild(inputSubject);

            const tdValue = document.createElement("td");
            const inputValue = document.createElement("input");
            inputValue.type = "number";
            inputValue.name = "value";
            inputValue.step = "0.25";
            inputValue.min = "0";
            inputValue.max = "20";
            inputValue.value = grade.value;
            inputValue.innerText = grade.value;
            tdValue.appendChild(inputValue);

            const tdActions = document.createElement("td");
            const BtnPut = document.createElement("button");
            BtnPut.textContent = "Modifier";
            BtnPut.classList.add("btn", "btn-secondary");
            tdActions.appendChild(BtnPut);
            BtnPut.addEventListener("click", async function(e) {
                e.preventDefault();
                const data = {subject: inputSubject.value.trim(), value: parseFloat(inputValue.value), student_id: Number(studentId)};
                try {
                    const response = await fetch(`/api/grades/update/${grade.id}`, {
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
                    const response = await fetch(`/api/grades/delete/${grade.id}`, {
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
            div.appendChild(BtnPut);
            div.appendChild(BtnDelete);
            tdActions.appendChild(div);
            tr.append(tdSubject, tdValue, tdActions);
            tbody.appendChild(tr);
        });
        document.getElementById("tab").appendChild(tbody);
    }

    
  } catch (error) {
    showNotification("Echec de la requête", "red");
  }
});