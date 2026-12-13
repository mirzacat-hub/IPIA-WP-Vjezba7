// ======= Kanban ploca =======
const STORAGE_KEY = "ipiKanbanBoard";
const STATUSES = ["todo", "progress", "done"];

const modal = document.getElementById("taskModal");
const taskInput = document.getElementById("taskInput");
const clearModal = document.getElementById("clearModal");

const DEFAULT_STATE = {
  todo: [],
  progress: [],
  done: []
};

let state = loadState();

function loadState() {
  try {
    const raw = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (raw && STATUSES.every(s => Array.isArray(raw[s]))) return raw;
  } catch (e) { /* neispravni podaci - krecemo ispocetka */ }
  return structuredClone(DEFAULT_STATE);
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

// Procitaj stanje iz DOM-a (nakon drag & drop) i snimi
function syncStateFromDom() {
  STATUSES.forEach(status => {
    const list = document.querySelector(`[data-status="${status}"] .taskList`);
    state[status] = [...list.querySelectorAll(".task")].map(t => t.dataset.text);
  });
  saveState();
  updateCounts();
}

function updateCounts() {
  STATUSES.forEach(status => {
    document.querySelector(`[data-status="${status}"] .count`).textContent = "(" + state[status].length + ")";
  });
}

function createTask(text) {
  const task = document.createElement("div");
  task.className = "task";
  task.dataset.text = text;
  task.draggable = true;

  const label = document.createElement("span");
  label.textContent = text;
  task.appendChild(label);

  const del = document.createElement("button");
  del.type = "button";
  del.className = "del";
  del.textContent = "\u2715";
  del.setAttribute("aria-label", "Obriši zadatak");
  del.addEventListener("click", () => { task.remove(); syncStateFromDom(); });
  task.appendChild(del);

  task.addEventListener("dragstart", e => {
    task.classList.add("dragging");
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", text); // Firefox zahtijeva podatke
  });
  task.addEventListener("dragend", () => {
    task.classList.remove("dragging");
    document.querySelectorAll(".taskList.over").forEach(l => l.classList.remove("over"));
    syncStateFromDom();
  });
  return task;
}

function render() {
  STATUSES.forEach(status => {
    const list = document.querySelector(`[data-status="${status}"] .taskList`);
    list.innerHTML = "";
    state[status].forEach(text => list.appendChild(createTask(text)));
  });
  updateCounts();
}

// ----- Dodavanje zadatka -----
function openModal(m) { m.style.display = "block"; }
function closeModal(m) { m.style.display = "none"; }

function addTaskFromModal() {
  const text = taskInput.value.trim();
  if (text === "") { taskInput.focus(); return; }
  state.todo.push(text);
  saveState();
  render();
  closeModal(modal);
}

document.getElementById("addTaskBtn").addEventListener("click", () => {
  taskInput.value = "";
  openModal(modal);
  taskInput.focus();
});
document.getElementById("modalAdd").addEventListener("click", addTaskFromModal);
document.getElementById("modalCancel").addEventListener("click", () => closeModal(modal));
taskInput.addEventListener("keydown", e => {
  if (e.key === "Enter") addTaskFromModal();
  if (e.key === "Escape") closeModal(modal);
});

// ----- Drag & drop (uz mjesto spustanja unutar kolone) -----
function getElementAfter(list, y) {
  const others = [...list.querySelectorAll(".task:not(.dragging)")];
  let closest = { offset: Number.NEGATIVE_INFINITY, element: null };
  others.forEach(child => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) closest = { offset, element: child };
  });
  return closest.element;
}

document.querySelectorAll(".taskList").forEach(list => {
  list.addEventListener("dragover", e => {
    e.preventDefault();
    const dragging = document.querySelector(".dragging");
    if (!dragging) return;
    list.classList.add("over");
    const after = getElementAfter(list, e.clientY);
    if (after) list.insertBefore(dragging, after);
    else list.appendChild(dragging);
  });
  list.addEventListener("dragleave", () => list.classList.remove("over"));
  list.addEventListener("drop", e => e.preventDefault());
});

// ----- Ocisti plocu -----
document.getElementById("clearBoardBtn").addEventListener("click", () => openModal(clearModal));
document.getElementById("clearYes").addEventListener("click", () => {
  state = structuredClone(DEFAULT_STATE);
  saveState();
  render();
  closeModal(clearModal);
});
document.getElementById("clearNo").addEventListener("click", () => closeModal(clearModal));

// Zatvori klikom van modala
window.addEventListener("click", e => {
  if (e.target === clearModal) closeModal(clearModal);
  if (e.target === modal) closeModal(modal);
});
window.addEventListener("keydown", e => {
  if (e.key === "Escape") { closeModal(clearModal); closeModal(modal); }
});

// ----- Snimi kao PNG (html2canvas se ucitava u HTML-u) -----
document.getElementById("saveBoardBtn").addEventListener("click", () => {
  if (typeof html2canvas === "undefined") {
    alert("Biblioteka html2canvas nije učitana. Provjerite internet vezu i osvježite stranicu.");
    return;
  }
  html2canvas(document.querySelector(".board")).then(canvas => {
    const link = document.createElement("a");
    link.download = "kanban_ploca.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
  });
});

render();
