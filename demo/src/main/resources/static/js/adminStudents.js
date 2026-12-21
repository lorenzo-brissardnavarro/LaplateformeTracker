// variables for the form to add a new student
const formRegister = document.getElementById('registerForm');
const firstnameInput = document.getElementById('firstname');
const lastnameInput = document.getElementById('lastname');
const ageInput = document.getElementById('age');
const emailInput = document.getElementById('email');

// We handle the submission of the form for adding a new student
formRegister.addEventListener("submit", async function(e) {
    e.preventDefault();

    // we retrieve the data to send it
    const data = {first_name: firstnameInput.value.trim(), last_name: lastnameInput.value.trim(), age: Number(ageInput.value), email: emailInput.value.trim(), password: String(firstnameInput.value.trim().toLowerCase() + lastnameInput.value.trim().toLowerCase()) + "123"};
    try {
        // API call to send the data
        const response = await apiFetch("/api/students/add", "POST", data);

        if (response.ok) {
            showNotification(response.result, "green");
            setTimeout(() => {
                window.location.href = "/admin";
            }, 2000);
        } else {
            const error = JSON.parse(response.result);
            showNotification(error.message, "red");
        }
    } catch (error) {
        showNotification("Une erreur est survenue lors de la création", "red");
    }

});


// variables for managing pagination
let currentPage = 0;
const pageSize = 3;

// Retrieving students based on the current page and the number of students per page
async function getStudents(page = 0) {
    try {
        const response = await apiFetch(`/api/students/all-pagination?page=${page}&size=${pageSize}`, "GET", null, "json");

        if (!response.ok) {
        throw new Error(`Erreur HTTP : ${response.status}`);
        }
        const data = response.result;
        currentPage = data.number;
        displayStudents(data.content);
        updatePagination(data);

    } catch (error) {
    showNotification("Echec de la requête", "red");
  }
}

// display of students retrieved from the database
function displayStudents(students) {

    const tbody = document.getElementById("textTab");
    tbody.innerHTML = "";

    students.forEach((student) => {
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

        // managing changes to a student’s personal information
        const BtnPut = document.createElement("button");
        BtnPut.classList.add("btn", "btn-secondary");
        BtnPut.textContent = "Modifier";
        tdActions.appendChild(BtnPut);
        BtnPut.addEventListener("click", async function(e) {
            e.preventDefault();
            const data = {first_name: inputPrenom.value.trim(), last_name: inputNom.value.trim(), age: Number(inputAge.value), email: inputEmail.value.trim()};
            try {
                const response = await apiFetch(`/api/students/update/${student.id}`, "PUT", data);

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

        // Process for removing a student
        const BtnDelete = document.createElement("button");
        BtnDelete.textContent = "Supprimer";
        BtnDelete.classList.add("btn", "btn-danger");
        tdActions.appendChild(BtnDelete);
        BtnDelete.addEventListener("click", async function(e) {
            e.preventDefault();
            try {
                const response = await apiFetch(`/api/students/delete/${student.id}`, "DELETE");
                
                if (!response.ok) {
                    const error = JSON.parse(response.result);
                    showNotification(error.message, "red");
                } else {
                    showNotification(response.result, "green");
                    getStudents(currentPage);
                }
            } catch (error) {
                showNotification("Echec de la suppression", "red");
            }
        });

        const div = document.createElement("div");
        div.classList.add("btn-group");
        div.append(BtnNotes, BtnPut, BtnDelete);
        tdActions.appendChild(div);
        tr.append(tdNom, tdPrenom, tdAge, tdEmail, tdActions);
        tbody.appendChild(tr);
    });
}

// paginating to update the display of the buttons and disable them if necessary
function updatePagination(data) {
    if(data.totalPages > 0) {
        const page = data.number + 1;
        document.getElementById("pageNumber").textContent = "Page " + page + " / " + data.totalPages;
    } else {
        document.getElementById("pageNumber").textContent = "Aucune page";
    }

    document.getElementById("previous").disabled = data.first || data.totalPages === 0;
    document.getElementById("next").disabled = data.last || data.totalPages === 0;
}


// If the user presses the ‘Back’ button, they will return to the previous page
document.getElementById("previous").addEventListener("click", () => {
    if(currentPage > 0) {
        getStudents(currentPage - 1);
    }
})

// If the user clicks the ‘Next’ button, they will be taken to the next page
document.getElementById("next").addEventListener("click", () => {
    getStudents(currentPage + 1);
})

// As soon as the DOM has loaded, the method is called to retrieve the students
document.addEventListener("DOMContentLoaded", () => {
    getStudents();
})


