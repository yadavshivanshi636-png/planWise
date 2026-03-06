
document.addEventListener("DOMContentLoaded", () => {
    if (document.getElementById("taskList")) showTasks();
});

function addTask() {
    let subject = document.getElementById("subject").value;
    let task = document.getElementById("task").value;
    let date = document.getElementById("date").value;

    if (!subject || !task || !date) {
        alert("Please fill all fields!");
        return;
    }

    let studyTask = { subject, task, date, completed: false };
    let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];
    tasks.push(studyTask);
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
    alert("Task added!");
}
function showTasks() {
    let tasks = JSON.parse(localStorage.getItem("studyTasks")) || [];
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    tasks.forEach((item, index) => {
        let li = document.createElement("li");
        li.className = item.completed ? "completed" : "";
        li.innerHTML = `
            <span>${item.subject} – ${item.task} (📅 ${item.date})</span>
            <div>
                <button onclick="markComplete(${index})">✔</button>
                <button onclick="deleteTask(${index})">🗑</button>
            </div>
        `;
        taskList.appendChild(li);
    });
}

function markComplete(index) {
    let tasks = JSON.parse(localStorage.getItem("studyTasks"));
    tasks[index].completed = !tasks[index].completed;
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
    showTasks();
}

function deleteTask(index) {
    let tasks = JSON.parse(localStorage.getItem("studyTasks"));
    tasks.splice(index, 1);
    localStorage.setItem("studyTasks", JSON.stringify(tasks));
    showTasks();
}
