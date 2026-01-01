
let tasks = [];
let currentFilter = "all";

const input = document.querySelector("#todo-input");
const addBtn = document.querySelector("#add-btn");
const list = document.querySelector("#todo-list");
const statsContainer = document.querySelector("#stats");


const saveToLocalStorage = () => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};

const loadFromLocalStorage = () => {
  const data = localStorage.getItem("tasks");
  tasks = data ? JSON.parse(data) : [];
};

const addTask = () => {
  const text = input.value.trim();
  if (!text) return;

  const newTask = {
    id: Date.now(),
    text,
    completed: false,
  };

  tasks.push(newTask);
  updateUI();
  input.value = "";
};

window.deleteTask = (id) => {
  tasks = tasks.filter(t => t.id !== id);
  updateUI();
};

window.toggleTask = (id) => {
  tasks = tasks.map(t =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  updateUI();
};

const renderTasks = () => {
  list.innerHTML = "";
  
  const filteredTasks = tasks.filter(t => {
    if (currentFilter === "active") return !t.completed;
    if (currentFilter === "completed") return t.completed;
    return true;
  });

  filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = `list-group-item d-flex justify-content-between align-items-center ${task.completed ? "text-decoration-line-through" : ""}`;

    li.innerHTML = `
      <span>${task.text}</span>
      <div>
        <button class="btn btn-sm btn-outline-success me-2" onclick="toggleTask(${task.id})">✔</button>
        <button class="btn btn-sm btn-outline-danger" onclick="deleteTask(${task.id})">✖</button>
      </div>
    `;
    list.appendChild(li);
  });

  renderStats();
};

const renderStats = () => {
  const total = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  
  statsContainer.innerText = total > 0 
    ? `Stats: ${completedCount} of ${total} tasks completed` 
    : "Your list is empty";
};

const updateUI = () => {
  saveToLocalStorage();
  renderTasks();
};


addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") addTask();
});

document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", (e) => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    e.target.classList.add("active");
    currentFilter = e.target.dataset.filter;
    renderTasks();
  });
});


loadFromLocalStorage();
renderTasks();