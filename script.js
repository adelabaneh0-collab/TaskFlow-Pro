const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasksEl = document.getElementById("totalTasks");
const activeTasksEl = document.getElementById("activeTasks");
const doneTasksEl = document.getElementById("doneTasks");

const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const completedBtn = document.getElementById("completedBtn");
const themeToggle = document.getElementById("themeToggle");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
  totalTasksEl.textContent = tasks.length;
  activeTasksEl.textContent = tasks.filter(t => !t.completed).length;
  doneTasksEl.textContent = tasks.filter(t => t.completed).length;
}

function setActive(btn) {
  allBtn.classList.remove("active");
  activeBtn.classList.remove("active");
  completedBtn.classList.remove("active");
  btn.classList.add("active");
}

function renderTasks() {
  taskList.innerHTML = "";

  let filtered = tasks;
  if (filter === "active") filtered = tasks.filter(t => !t.completed);
  if (filter === "completed") filtered = tasks.filter(t => t.completed);

  filtered.forEach(taskObj => {
    const index = tasks.indexOf(taskObj);

    const task = document.createElement("div");
    task.className = "task";
    if (taskObj.completed) task.classList.add("completed");

    const text = document.createElement("span");
    text.textContent = taskObj.text;

    const completeBtn = document.createElement("button");
    completeBtn.textContent = taskObj.completed ? "Undo" : "Complete";
    completeBtn.className = "complete-btn";
    completeBtn.onclick = () => {
      tasks[index].completed = !tasks[index].completed;
      saveTasks();
      renderTasks();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.className = "edit-btn";
    editBtn.onclick = () => {
      const newText = prompt("Edit task:", taskObj.text);
      if (newText) {
        tasks[index].text = newText;
        saveTasks();
        renderTasks();
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete-btn";
    deleteBtn.onclick = () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    };

    task.appendChild(text);
    task.appendChild(completeBtn);
    task.appendChild(editBtn);
    task.appendChild(deleteBtn);

    taskList.appendChild(task);
  });

  updateStats();
}

addBtn.onclick = () => {
  if (!taskInput.value.trim()) return;

  tasks.push({
    text: taskInput.value,
    completed: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
};

allBtn.onclick = () => { filter = "all"; setActive(allBtn); renderTasks(); };
activeBtn.onclick = () => { filter = "active"; setActive(activeBtn); renderTasks(); };
completedBtn.onclick = () => { filter = "completed"; setActive(completedBtn); renderTasks(); };

themeToggle.onclick = () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme",
    document.body.classList.contains("dark") ? "dark" : "light"
  );
};

if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}

renderTasks();
updateStats();