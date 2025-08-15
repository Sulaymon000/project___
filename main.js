const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const counter = document.getElementById("counter");
const filterBtns = document.querySelectorAll(".filter-btn");

let tasks = [];
let currentFilter = "all";

addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  taskInput.value = "";
  renderTasks();
});

taskList.addEventListener("click", (e) => {
  if (e.target.classList.contains("toggle")) {
    const index = e.target.dataset.index;
    tasks[index].done = !tasks[index].done;
    renderTasks();
  }
  if (e.target.classList.contains("delete")) {
    const index = e.target.dataset.index;
    tasks.splice(index, 1);
    renderTasks();
  }
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

function renderTasks() {
  taskList.innerHTML = "";
  let filteredTasks = tasks;
  if (currentFilter === "done") {
    filteredTasks = tasks.filter((t) => t.done);
  } else if (currentFilter === "not-done") {
    filteredTasks = tasks.filter((t) => !t.done);
  }

  filteredTasks.forEach((task, index) => {
    taskList.innerHTML += `
    <li class="flex items-center justify-between p-2 bg-gray-50 rounded shadow">
      <span class="flex-1 cursor-pointer toggle ${
        task.done ? "line-through text-gray-400" : ""
      }" data-index="${index}">
        ${task.text}
      </span>
      <button class="delete text-red-500 hover:text-red-700 ml-3" data-index="${index}">✖</button>
    </li>
  `;
  });

  const doneCount = tasks.filter((t) => t.done).length;
  const notDoneCount = tasks.length - doneCount;
  counter.textContent = `Bajarilgan: ${doneCount} | Bajarilmagan: ${notDoneCount}`;
}

renderTasks();
