// ─── DOM References ───────────────────────────────────────────────────────────
const form      = document.getElementById('task-form');
const input     = document.getElementById('task-input');
const list      = document.getElementById('task-list');
const emptyMsg  = document.getElementById('empty-msg');

// ─── LocalStorage Key ─────────────────────────────────────────────────────────
const STORAGE_KEY = 'study-tracker-tasks';

// ─── Load tasks from localStorage (returns array) ─────────────────────────────
function loadTasks() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

// ─── Save tasks array to localStorage ─────────────────────────────────────────
function saveTasks(tasks) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// ─── In-memory task list, seeded from localStorage ────────────────────────────
let tasks = loadTasks();

// ─── Render all tasks to the DOM ──────────────────────────────────────────────
function render() {
  list.innerHTML = '';
  emptyMsg.style.display = tasks.length === 0 ? 'block' : 'none';

  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.className = 'task-item' + (task.completed ? ' completed' : '');

    // Checkbox to toggle completion
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', `Mark "${task.title}" as ${task.completed ? 'incomplete' : 'complete'}`);
    checkbox.addEventListener('change', () => completeTask(index));

    // Task title label
    const span = document.createElement('span');
    span.className = 'task-title';
    span.textContent = task.title;

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.className = 'delete-btn';
    deleteBtn.textContent = '✕';
    deleteBtn.setAttribute('aria-label', `Delete "${task.title}"`);
    deleteBtn.addEventListener('click', () => deleteTask(index));

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);
    list.appendChild(li);
  });
}

// ─── Add a new task ───────────────────────────────────────────────────────────
function addTask(title) {
  tasks.push({ title: title.trim(), completed: false });
  saveTasks(tasks);
  render();
}

// ─── Toggle completion status of a task ───────────────────────────────────────
function completeTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks(tasks);
  render();
}

// ─── Delete a task by index ────────────────────────────────────────────────────
function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks(tasks);
  render();
}

// ─── Form submit handler ───────────────────────────────────────────────────────
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const value = input.value.trim();

  // Prevent adding empty tasks — shake the input as feedback
  if (!value) {
    input.classList.add('shake');
    input.addEventListener('animationend', () => input.classList.remove('shake'), { once: true });
    return;
  }

  addTask(value);
  input.value = '';
  input.focus();
});

// ─── Initial render on page load ──────────────────────────────────────────────
render();
