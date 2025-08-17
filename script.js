let tasks = [];
let nextId = 1;

const newTaskInput = document.getElementById("newTaskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = task.isCompleted ? "completed" : "";
    li.textContent = task.title;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = task.isCompleted ? "Undo" : "Done";
    toggleBtn.onclick = () => toggleTask(task.id);

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.onclick = () => editTask(task.id);

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.onclick = () => deleteTask(task.id);

    li.appendChild(toggleBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);
  });
}

addTaskBtn.onclick = () => {
  const title = newTaskInput.value.trim();
  if (title) {
    tasks.push({ id: nextId++, title, isCompleted: false });
    newTaskInput.value = "";
    renderTasks();
  }
};

function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.isCompleted = !task.isCompleted;
    renderTasks();
  }
}

function editTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    const newTitle = prompt("Edit task title:", task.title);
    if (newTitle !== null && newTitle.trim() !== "") {
      task.title = newTitle.trim();
      renderTasks();
    }
  }
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  renderTasks();
}

renderTasks();
