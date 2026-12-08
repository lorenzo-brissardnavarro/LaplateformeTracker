const parameters = new URLSearchParams(window.location.search);
const studentId = parameters.get("studentId");
console.log("ID de l'étudiant :", studentId);