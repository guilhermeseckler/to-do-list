const tasks = [
  { title: "Comprar comida para o gato", type: "Urgente" },
  { title: "Consertar Computador", type: "Importante" },
  { title: "Beber água", type: "Normal" },
  { title: "Enviar relatório trimestral", type: "Importante" },
  { title: "Fazer exercícios físicos", type: "Normal" },
  { title: "Agendar consulta médica", type: "Urgente" },
  { title: "Ler pelo menos um capítulo de um livro", type: "Normal" },
  { title: "Limpar a despensa", type: "Importante" },
  { title: "Pagar a conta de energia", type: "Urgente" },
  { title: "Assistir a um documentário interessante", type: "Normal" },
];

// ── DOM ──
const taskList = document.querySelector("ul");
const titleInput = document.querySelector("#input_title");
const typeInput = document.querySelector(".form__input--priority");
const addTaskButton = document.querySelector(".form__button--add-task");
const searchInput = document.getElementById("search-input");
const filterButtons = document.querySelectorAll(".filter__btn");

// ── ESTADO ──
let activeFilter = "all";
let searchText = "";

// ── TOAST ──
function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("toast--visible");

  setTimeout(() => {
    toast.classList.remove("toast--visible");
  }, 2000);
}

// ── RENDERIZA ──
function renderElements(arr) {
  taskList.innerHTML = "";

  let filtered = arr.filter((task) => {
    if (activeFilter === "all") return true;
    return task.type.toLowerCase() === activeFilter;
  });

  filtered = filtered.filter((task) =>
    task.title.toLowerCase().includes(searchText.toLowerCase()),
  );

  filtered.forEach((task) => {
    const li = createTaskItem(task.title, task.type, arr.indexOf(task));
    taskList.appendChild(li);
  });
}

// ── CRIA ITEM ──
function createTaskItem(title, type, index) {
  const taskName = document.createElement("li");
  const taskDiv = document.createElement("div");
  const taskSpan = document.createElement("span");
  const taskP = document.createElement("p");
  const deleteButton = document.createElement("button");

  taskName.classList.add("task__item");
  taskDiv.classList.add("task-info__container");
  taskSpan.classList.add("task-type");
  deleteButton.classList.add("task__button--remove-task");

  taskName.appendChild(taskDiv);
  taskDiv.appendChild(taskSpan);
  taskDiv.appendChild(taskP);
  taskName.appendChild(deleteButton);

  taskP.textContent = title;

  deleteButton.addEventListener("click", () => {
    tasks.splice(index, 1);
    renderElements(tasks);
    showToast("Task removed.");
  });

  taskP.addEventListener("click", () => {
    taskName.classList.toggle("task--done");
    if (taskName.classList.contains("task--done")) {
      showToast("Task completed ✓");
    }
  });

  if (type.toLowerCase() === "urgente") taskSpan.classList.add("span-urgent");
  if (type.toLowerCase() === "importante")
    taskSpan.classList.add("span-important");
  if (type.toLowerCase() === "normal") taskSpan.classList.add("span-normal");

  return taskName;
}

// ── ADICIONAR ──
addTaskButton.addEventListener("click", (e) => {
  e.preventDefault();

  const title = titleInput.value.trim();
  const type = typeInput.value;

  if (title && type) {
    tasks.unshift({ title, type });
    titleInput.value = "";
    typeInput.value = "";
    showToast("Task added!");
    renderElements(tasks);
  }
});

// ── FILTRO POR PRIORIDADE ──
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((btn) => btn.classList.remove("filter__btn--active"));
    button.classList.add("filter__btn--active");
    activeFilter = button.dataset.filter;
    renderElements(tasks);
  });
});

// ── BUSCA ──
searchInput.addEventListener("input", () => {
  searchText = searchInput.value;
  renderElements(tasks);
});

// ── INICIAL ──
renderElements(tasks);
