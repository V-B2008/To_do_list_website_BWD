// Get the HTML elements
const taskInput = document.getElementById("taskInput");
const addButton = document.getElementById("addButton");
const taskList = document.getElementById("taskList");
const clearButton = document.getElementById("clearButton");
const message = document.getElementById("message");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];

// Display all tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {
        const listItem = document.createElement("li");

        const taskText = document.createElement("span");
        taskText.textContent = task.text;
        taskText.className = "task-text";

        if (task.completed) {
            taskText.classList.add("completed");
        }

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const doneButton = document.createElement("button");
        doneButton.textContent = task.completed ? "Undo" : "Done";
        doneButton.className = "done-button";

        doneButton.addEventListener("click", function() {
            toggleTask(index);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";

        deleteButton.addEventListener("click", function() {
            deleteTask(index);
        });

        actions.appendChild(doneButton);
        actions.appendChild(deleteButton);

        listItem.appendChild(taskText);
        listItem.appendChild(actions);

        taskList.appendChild(listItem);
    });
}

// Save tasks in Local Storage
function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}

// Add a new task
function addTask() {
    const taskName = taskInput.value.trim();

    if (taskName === "") {
        message.textContent = "Please enter a task first.";
        return;
    }

    tasks.push({
        text: taskName,
        completed: false
    });

    taskInput.value = "";
    message.textContent = "";

    saveTasks();
    displayTasks();
    taskInput.focus();
}

// Mark task as completed or incomplete
function toggleTask(index) {
    tasks[index].completed = !tasks[index].completed;

    saveTasks();
    displayTasks();
}

// Delete a task
function deleteTask(index) {
    tasks.splice(index, 1);

    saveTasks();
    displayTasks();
}

// Clear all tasks
function clearAllTasks() {
    if (tasks.length === 0) {
        message.textContent = "There are no tasks to clear.";
        return;
    }

    tasks = [];

    saveTasks();
    displayTasks();

    message.textContent = "";
}

// Add button event
addButton.addEventListener("click", addTask);

// Add task by pressing Enter
taskInput.addEventListener("keydown", function(event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Clear all button event
clearButton.addEventListener("click", clearAllTasks);

// Display saved tasks when website opens
displayTasks();
