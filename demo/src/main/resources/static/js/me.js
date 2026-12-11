document.addEventListener("DOMContentLoaded", async function(e) {
    try {
        const [responseStudent, responseGrades, responseAVG] = await Promise.all([
            fetch("/api/students/me", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            }),
            fetch("/api/grades/myGrades", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            }),
            fetch("/api/grades/myAvg", {
                method: "GET",
                headers: {
                    "Content-Type": "application/json"
                }
            })
        ]);

        const student = await responseStudent.json();
        const grades = await responseGrades.json();
        const avg = await responseAVG.json();

        document.getElementById("userName").textContent = "Bonjour, " + student.first_name + " " + student.last_name;
        document.getElementById("userAvatar").textContent = student.first_name.charAt(0);

        document.getElementById("firstName").textContent = student.first_name;
        document.getElementById("lastName").textContent = student.last_name;
        document.getElementById("email").textContent = student.email;
        document.getElementById("age").textContent = student.age + " ans";

        if(avg !== 0.0) {
            const avgText = document.createElement("p");
            avgText.textContent = "Moyenne générale de " + avg + " / 20";
            avgText.classList.add("grade");
            document.getElementById("textTab").after(avgText);
        }
        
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
    } catch (error) {
        console.error("Erreur lors de la récupération des informations du student connecté:", error);
    }
});


document.getElementById("pdfButton").addEventListener("click", async () => {
    try {
        const response = await fetch("/api/students/pdf");

        if(!response.ok) {
            throw new Error("Erreur lors du téléchargement");
        }

        const blob = await response.blob();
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