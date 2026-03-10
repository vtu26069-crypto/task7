let students = [];
let logs = [];
let idCounter = 1;

// Trigger function (AUTO LOGGING)
function logAction(action, recordId) {
    const now = new Date();
    logs.push({
        action: action,
        id: recordId,
        date: now.toLocaleDateString(),
        time: now.toLocaleTimeString()
    });
    displayLogs(); // VIEW refresh
}

// INSERT trigger simulation
function insertRecord() {
    const name = document.getElementById("name").value;
    const dept = document.getElementById("dept").value;

    if (!name || !dept) return alert("Enter all details");

    const student = {
        id: idCounter++,
        name,
        dept
    };

    students.push(student);
    logAction("INSERT", student.id);
    displayStudents();
}

// UPDATE trigger simulation
function updateRecord() {
    if (students.length === 0) return alert("No records to update");

    const lastStudent = students[students.length - 1];
    lastStudent.dept = "UPDATED";

    logAction("UPDATE", lastStudent.id);
    displayStudents();
}

// Display students table
function displayStudents() {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    students.forEach(s => {
        table.innerHTML += `
            <tr>
                <td>${s.id}</td>
                <td>${s.name}</td>
                <td>${s.dept}</td>
            </tr>
        `;
    });
}

// VIEW: Daily activity report
function displayLogs() {
    const logTable = document.getElementById("logTable");
    logTable.innerHTML = "";

    logs.forEach(log => {
        logTable.innerHTML += `
            <tr>
                <td>${log.action}</td>
                <td>${log.id}</td>
                <td>${log.date}</td>
                <td>${log.time}</td>
            </tr>
        `;
    });
}