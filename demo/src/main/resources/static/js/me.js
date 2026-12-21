// function to retrieve all the details (surname, first name, age, email address, marks and average) of the currently logged-in user
async function getStudent() {
    try {
        const [responseStudent, responseGrades, responseAVG] = await Promise.all([
            apiFetch("/api/students/me", "GET", null, "json"),
            apiFetch("/api/grades/myGrades", "GET", null, "json"),
            apiFetch("/api/grades/myAvg", "GET", null, "json")
        ]);

        if(!responseStudent.ok || !responseGrades.ok || !responseAVG.ok) {
            throw new Error("Erreur lors de la récupération des données");
        }

        const student = await responseStudent.result;
        const grades = await responseGrades.result;
        const avg = await responseAVG.result;

        displayStudent(student, grades, avg);
    } catch (error) {
        showNotification("Erreur lors de la récupération des informations du student connecté", "red");
    }
}

// function to display all the retrieved information
function displayStudent(student, grades, avg) {
    document.getElementById("userName").textContent = "Bonjour, " + student.first_name + " " + student.last_name;
    document.getElementById("userAvatar").textContent = student.first_name.charAt(0);

    document.getElementById("firstName").textContent = student.first_name;
    document.getElementById("lastName").textContent = student.last_name;
    document.getElementById("email").textContent = student.email;
    document.getElementById("age").textContent = student.age + " ans";

    // If the average is not zero, it can be displayed
    if(avg !== 0.0) {
        const avgText = document.createElement("p");
        avgText.textContent = "Moyenne générale de " + avg + " / 20";
        avgText.classList.add("grade");
        document.getElementById("textTab").after(avgText);
    }
    
    // If the student has no grades, a message is displayed; otherwise, a loop is used to iterate through and display each grade
    const container = document.getElementById("textTab");
    if(grades.length === 0) {
        const text = document.createElement("p");
        text.textContent = "Aucune note disponible.";
        container.appendChild(text);
    } else {
        const table = document.createElement("table");
        const thead = document.createElement("thead");
        const headerRow = document.createElement("tr");
        const subjectHeader = document.createElement("th");
        subjectHeader.textContent = "Matière";
        const valueHeader = document.createElement("th");
        valueHeader.textContent = "Note";
        headerRow.appendChild(subjectHeader);
        headerRow.appendChild(valueHeader);
        thead.appendChild(headerRow);
        table.appendChild(thead);
        container.appendChild(table);

        grades.forEach((grade) => {
            const tr = document.createElement("tr");
            const subjectCell = document.createElement("td");
            subjectCell.textContent = grade.subject;
            const valueCell = document.createElement("td");
            valueCell.textContent = grade.value + " / 20";
            tr.appendChild(subjectCell);
            tr.appendChild(valueCell);
            table.appendChild(tr);
        });
    }
}

document.addEventListener("DOMContentLoaded", async function(e) {
    getStudent();
});

// If the user clicks on the PDF button, an API call is made to retrieve the data, add it to the PDF template and then initiate the file download
document.getElementById("pdfButton").addEventListener("click", async () => {
    try {
        const response = await apiFetch("/api/students/pdf", "GET", null, "blob");

        if(!response.ok) {
            throw new Error("Erreur lors du téléchargement");
        }

        const blob = response.result;
        const url = window.URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "bulletin.pdf";
        link.click();
        window.URL.revokeObjectURL(url);
    } catch (error) {
        console.error("Erreur lors du téléchargement");
    }
})