
let tasks = load();
let filter = "all";

const list = document.getElementById("list");
const form = document.getElementById("form");
const input = document.getElementById("text");
const count = document.getElementById("count");

function load() {
  try {
    const data = JSON.parse(localStorage.getItem("tasks"));
    if (!Array.isArray(data)) return [];

    return data.filter(task =>
      task &&
      (typeof task.id === "number" || typeof task.id === "string") &&
      typeof task.text === "string" &&
      typeof task.done === "boolean"
    );
  } catch (error) {
    return [];
  }
}

function save() {
  try {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  } catch (error) {
    console.error("Unable to save tasks:", error);
  }
}

function render() {
  list.innerHTML = "";

  const visible = tasks.filter(task => {
    return filter === "all" ||
      (filter === "done" ? task.done : !task.done);
  });

  if (visible.length === 0) {
    const message = document.createElement("li");
    message.className = "empty";
    message.textContent = "Nothing here yet.";
    list.append(message);
  }

  visible.forEach(task => {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.className = task.done ? "done" : "";

    const label = document.createElement("span");
    label.textContent = task.text;

    const toggle = document.createElement("button");
    toggle.textContent = task.done ? "Undo" : "Done";
    toggle.dataset.action = "toggle";

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.dataset.action = "delete";

    li.append(label, toggle, del);
    list.append(li);
  });

  const remaining = tasks.filter(task => !task.done).length;
  count.textContent = remaining + " left";

  document.querySelectorAll("#filters button").forEach(button => {
    button.classList.toggle(
      "active",
      button.dataset.filter === filter
    );
  });
}

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  tasks.push({
    id: Date.now(),
    text: text,
    done: false
  });

  input.value = "";
  save();
  render();
});

list.addEventListener("click", function(event) {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  const item = button.closest("li[data-id]");
  if (!item) return;

  const id = item.dataset.id;

  if (button.dataset.action === "delete") {
    tasks = tasks.filter(task => String(task.id) !== id);
  }

  if (button.dataset.action === "toggle") {
    tasks.forEach(task => {
      if (String(task.id) === id) {
        task.done = !task.done;
      }
    });
  }

  save();
  render();
});

document.getElementById("filters").addEventListener("click", function(event) {
  const selected = event.target.dataset.filter;
  if (!selected) return;

  filter = selected;
  render();
});

document.getElementById("clear").addEventListener("click", function() {
  tasks = tasks.filter(task => !task.done);
  save();
  render();
});

render();
