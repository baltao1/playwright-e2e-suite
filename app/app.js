// Tiny dependency-free task board. State persists to localStorage so the E2E
// suite can assert that reloads keep data — a realistic thing to test.

const STORAGE_KEY = "task-board.tasks";

let tasks = load();
let filter = "all";

const els = {
  form: document.getElementById("new-task-form"),
  input: document.getElementById("new-task-input"),
  list: document.getElementById("task-list"),
  remaining: document.querySelector('[data-testid="remaining-count"]'),
  clearCompleted: document.querySelector('[data-testid="clear-completed"]'),
  emptyState: document.getElementById("empty-state"),
  filters: document.querySelectorAll(".filter"),
};

function load() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function visibleTasks() {
  if (filter === "active") return tasks.filter((t) => !t.done);
  if (filter === "completed") return tasks.filter((t) => t.done);
  return tasks;
}

function render() {
  els.list.innerHTML = "";

  for (const task of visibleTasks()) {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " completed" : "");
    li.dataset.testid = "task";
    li.dataset.id = task.id;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.dataset.testid = "task-toggle";
    checkbox.addEventListener("change", () => toggle(task.id));

    const label = document.createElement("span");
    label.dataset.testid = "task-title";
    label.textContent = task.title;

    const del = document.createElement("button");
    del.className = "delete";
    del.dataset.testid = "task-delete";
    del.setAttribute("aria-label", "delete task");
    del.textContent = "×";
    del.addEventListener("click", () => remove(task.id));

    li.append(checkbox, label, del);
    els.list.appendChild(li);
  }

  const remaining = tasks.filter((t) => !t.done).length;
  els.remaining.textContent = `${remaining} task${remaining === 1 ? "" : "s"} left`;
  els.emptyState.hidden = tasks.length !== 0;
}

function add(title) {
  const trimmed = title.trim();
  if (!trimmed) return;
  tasks.push({ id: Date.now() + Math.random(), title: trimmed, done: false });
  save();
  render();
}

function toggle(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) task.done = !task.done;
  save();
  render();
}

function remove(id) {
  tasks = tasks.filter((t) => t.id !== id);
  save();
  render();
}

function clearCompleted() {
  tasks = tasks.filter((t) => !t.done);
  save();
  render();
}

function setFilter(next) {
  filter = next;
  els.filters.forEach((b) =>
    b.classList.toggle("active", b.dataset.filter === next)
  );
  render();
}

els.form.addEventListener("submit", (e) => {
  e.preventDefault();
  add(els.input.value);
  els.input.value = "";
});

els.clearCompleted.addEventListener("click", clearCompleted);
els.filters.forEach((b) =>
  b.addEventListener("click", () => setFilter(b.dataset.filter))
);

render();
