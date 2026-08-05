// =====================
// Select Elements
// =====================
const searchInput = document.getElementById("search-input");
const taskInput = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const emptyState = document.getElementById("empty-state");
const totalTask = document.getElementById("total-task");
const clearBtn = document.getElementById("clear-btn");
const completedTask = document.getElementById("completed-task");
const pendingTask = document.getElementById("pending-task");
const allBtn = document.getElementById("all-btn");
const completedBtn = document.getElementById("completed-btn");
const pendingBtn = document.getElementById("pending-btn");
const priorityInput = document.getElementById("priority");
const dueDateInput = document.getElementById("due-date");


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// =====================
// Display Tasks
// =====================

function displayTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks;

    // Filter
    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(task => task.completed);
    } else if (currentFilter === "pending") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    // Search
    const query = searchInput.value.toLowerCase();

    console.log("Search:", query);
    console.log("Before Filter:", filteredTasks);

    filteredTasks = filteredTasks.filter(task =>
        task.text.toLowerCase().includes(query)
    );

    console.log("After Filter:", filteredTasks);
    // Empty State
    if (filteredTasks.length === 0) {
        emptyState.style.display = "block";
    } else {
        emptyState.style.display = "none";
    }

    filteredTasks.forEach((task) => {

        let li = document.createElement("li");



        li.innerHTML = `
    <input
        type="checkbox"
        ${task.completed ? "checked" : ""}
        onchange="toggleTask(${task.id})">

   <span class="${task.completed ? "completed" : ""}">
    ${task.text}
</span>

    <small>
        ${task.completed ? "✅ Completed" : "⏳ Pending"}
    </small>
    <small>Priority: ${task.priority}</small>
    <small>📅 Due: ${task.dueDate || "No Date"}</small>
    
     <button class="edit-btn" onclick="editTask(${task.id})">
    Edit
</button>
    <button class="delete-btn" onclick="deleteTask(${task.id})">
        Delete
    </button>
`;

        taskList.appendChild(li);

    });

    totalTask.textContent = tasks.length;


    const completed = tasks.filter(task => task.completed).length;
    const pending = tasks.filter(task => !task.completed).length;

    completedTask.textContent = completed;
    pendingTask.textContent = pending;


    localStorage.setItem("tasks", JSON.stringify(tasks));

}

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.completed = !task.completed;

    displayTasks();

}

// =====================
// Add Task
// =====================

function addTask() {

    let task = taskInput.value.trim();

    if (task === "") {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: task,
        priority: priorityInput.value,
        dueDate: dueDateInput.value,
        completed: false
    });
    taskInput.value = "";
    priorityInput.value = "";
    dueDateInput.value = "";

    displayTasks();

}

// =====================
// Delete Task
// =====================

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    displayTasks();

}

// =====================
// Clear All
// =====================

clearBtn.addEventListener("click", function () {

    if (confirm("Delete all completed tasks?")) {

        tasks = tasks.filter(task => !task.completed);

        displayTasks();

    }

});

// =====================
// Add Button
// =====================

addBtn.addEventListener("click", addTask);

// =====================
// Enter Key
// =====================

taskInput.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        addTask();

    }

});

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    const updatedTask = prompt("Edit your task:", task.text);

    if (updatedTask === null) return;

    if (updatedTask.trim() === "") {
        alert("Task cannot be empty!");
        return;
    }

    task.text = updatedTask.trim();

    displayTasks();

}

let currentFilter = "all";

allBtn.addEventListener("click", function () {
    currentFilter = "all";
    displayTasks();
});

completedBtn.addEventListener("click", function () {
    currentFilter = "completed";
    displayTasks();
});

pendingBtn.addEventListener("click", function () {
    currentFilter = "pending";
    displayTasks();
});
searchInput.addEventListener("input", function () {
    displayTasks();
});





// =====================
// Load Tasks
// =====================

displayTasks();


