// We get the ‘studentId’ parameter from the URL
const parameters = new URLSearchParams(window.location.search);
const studentId = parameters.get("studentId");

// Variables relating to the form for adding notes
const addGradeForm = document.getElementById('addGradeForm');
const subjectInput = document.getElementById('subject');
const valueInput = document.getElementById('value');

// The form for adding a note has been submitted
addGradeForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const data = {subject: subjectInput.value.trim(), value: parseFloat(valueInput.value), student_id: Number(studentId)};
    try {
        // API call to send the data
        const response = await apiFetch("/api/grades/add", "POST", data)
        
        if (response.ok) {
            showNotification(response.result, "green");
            setTimeout(() => {
                window.location.href = "/grades?studentId=" + studentId;
            }, 2000);
        } else {
            const error = JSON.parse(response.result);
            showNotification(error.message, "red");
        }
    } catch (error) {
        showNotification("Une erreur est survenue lors de la création", "red");
    }

});

// Retrieving a student’s grades based on their ID
async function getGrades() {
    try {
        // we check that the retrieved ID actually exists in the database
        const responseStudent = await apiFetch("api/students/check/" + studentId, "GET");
        if (!responseStudent.ok) {
            if (responseStudent.status === 404) {
                window.location.href = "/404";
                return;
            }
        }

        // 2 API calls to retrieve the grades + the calculated average
        const [responseGrades, responseAVG] = await Promise.all([
            apiFetch("/api/grades/" + studentId, "GET", null, "json"),
            apiFetch("/api/grades/" + studentId + "/avg", "GET", null, "json")
        ]);
        
        if (!responseGrades.ok || !responseAVG.ok) {
        throw new Error(`Erreur HTTP : ${responseGrades.status} / ${responseAVG.status}`);
        }
        const grades = await responseGrades.result;
        const avg = await responseAVG.result;

        displayGrades(grades, avg);
    } catch (error) {
        showNotification("Echec de la requête", "red");
    }
}

// display of the student’s various grades
function displayGrades(grades, avg) {

    const tbody = document.getElementById("textTab");
    tbody.innerHTML = "";

    // If the average is not zero, it can be displayed on the page
    if(avg !== 0.0) {
        const avgText = document.createElement("p");
        avgText.textContent = "Moyenne générale de " + avg + " / 20";
        avgText.classList.add("grade");
        document.getElementById("putForm").after(avgText);
    }

    // If the student does not have a grade, a clear message is displayed; otherwise, a loop is used to iterate through and display each grade
    if (grades.length === 0) {
        const text = document.createElement("p");
        text.textContent = "Aucune note disponible.";
        document.getElementById("putForm").replaceWith(text);
    } else {
        grades.forEach((grade) => {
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

            // We handle the modification of an existing note
            const tdActions = document.createElement("td");
            const BtnPut = document.createElement("button");
            BtnPut.textContent = "Modifier";
            BtnPut.classList.add("btn", "btn-secondary");
            tdActions.appendChild(BtnPut);
            BtnPut.addEventListener("click", async function(e) {
                e.preventDefault();
                const data = {subject: inputSubject.value.trim(), value: parseFloat(inputValue.value), student_id: Number(studentId)};
                try {
                    const response = await apiFetch(`/api/grades/update/${grade.id}`, "PUT", data);
                
                    if (!response.ok) {
                        const error = JSON.parse(response.result);
                        showNotification(error.message, "red");
                    } else {
                        showNotification(response.result, "green");
                    }
                } catch (error) {
                    showNotification("Echec de la mise à jour", "red");
                }
            })

            // We handle the deletion of an existing note
            const BtnDelete = document.createElement("button");
            BtnDelete.textContent = "Supprimer";
            BtnDelete.classList.add("btn", "btn-danger");
            tdActions.appendChild(BtnDelete);
            BtnDelete.addEventListener("click", async function(e) {
                e.preventDefault();
                try {
                    const response = await apiFetch(`/api/grades/delete/${grade.id}`, "DELETE")

                    if (!response.ok) {
                        const error = JSON.parse(response.result);
                        showNotification(error.message, "red");
                    } else {
                        showNotification(response.result, "green");
                        getGrades();
                    }
                } catch (error) {
                    showNotification("Echec de la suppression", "red");
                }
            });

            const div = document.createElement("div");
            div.classList.add("btn-group");
            div.append(BtnPut ,BtnDelete);
            tdActions.appendChild(div);
            tr.append(tdSubject, tdValue, tdActions);
            tbody.appendChild(tr);
        });
    }
}

document.addEventListener("DOMContentLoaded", async function(e) {
    getGrades();
});