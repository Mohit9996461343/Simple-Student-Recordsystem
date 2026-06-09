let students = JSON.parse(localStorage.getItem("students")) || [];

displayStudents();

function addStudent() {

    let roll = document.getElementById("roll").value;
    let name = document.getElementById("name").value;
    let age = document.getElementById("age").value;

    if (roll === "" || name === "" || age === "") {
        alert("Please fill all fields");
        return;
    }

    students.push({
        roll: roll,
        name: name,
        age: age
    });

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

    document.getElementById("roll").value = "";
    document.getElementById("name").value = "";
    document.getElementById("age").value = "";
}

function displayStudents() {

    let table = document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach((student, index) => {

        table.innerHTML += `
        <tr>
            <td>${student.roll}</td>
            <td>${student.name}</td>
            <td>${student.age}</td>
            <td>
                <button onclick="deleteStudent(${index})">
                    Delete
                </button>
            </td>
        </tr>
        `;
    });
}

function deleteStudent(index) {

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();
}