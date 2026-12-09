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

        if (response.ok) {
            window.location.href = "/grades?studentId=" + studentId;
        } else {
            const error = await response.text();
            alert(error);
        }
    } catch (error) {
        console.error(error);
    }

});