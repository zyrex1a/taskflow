import "./theme.js";
import { loadTasks, saveTasks } from "./storage.js";
import { renderTasks, updateCounts } from "./ui.js";

let tasks = loadTasks();
const modal = bootstrap.Modal.getOrCreateInstance($("#taskModal")[0]);

const applyFilters = () => {
  const query = $("#searchInput").val().trim().toLowerCase();
  const priority = $("#filterPriority").val();

  $(".task-card").each((_, el) => {
    const task = tasks.find((t) => t.id === Number($(el).data("id")));
    if (!task) return;

    const matchesText = `${task.title} ${task.description}`.toLowerCase().includes(query);
    const matchesPriority = !priority || task.priority === priority;

    $(el).toggleClass("d-none", !(matchesText && matchesPriority));
  });
};

const persist = () => {
  saveTasks(tasks);
  renderTasks(tasks);
  applyFilters();
};

const resetForm = () => {
  $("#taskId").val("");
  $("#taskTitle, #taskDesc").val("").removeClass("is-invalid");
  $("#taskPriority").val("low");
  $("#modalTitle").text("Nouvelle tâche");
};

$("#addBtn").on("click", resetForm);

$("#saveTask").on("click", () => {
  const title = $("#taskTitle").val().trim();

  if (!title) {
    $("#taskTitle").addClass("is-invalid");
    return;
  }

  const description = $("#taskDesc").val().trim();
  const priority = $("#taskPriority").val();
  const id = Number($("#taskId").val());

  if (id) {
    tasks = tasks.map((t) => (t.id === id ? { ...t, title, description, priority } : t));
  } else {
    tasks = [...tasks, { id: Date.now(), title, description, priority, status: "todo" }];
  }

  persist();
  modal.hide();
  resetForm();
});

$(document).on("click", ".btn-edit", function () {
  const id = Number($(this).closest(".task-card").data("id"));
  const task = tasks.find((t) => t.id === id);
  if (!task) return;

  $("#taskId").val(task.id);
  $("#taskTitle").val(task.title).removeClass("is-invalid");
  $("#taskDesc").val(task.description);
  $("#taskPriority").val(task.priority);
  $("#modalTitle").text("Modifier la tâche");
  modal.show();
});

$(document).on("click", ".btn-delete", function () {
  const id = Number($(this).closest(".task-card").data("id"));
  if (!confirm("Supprimer cette tâche ?")) return;

  tasks = tasks.filter((t) => t.id !== id);
  persist();
});

// Recherche et filtres
$("#searchInput").on("input", applyFilters);
$("#filterPriority").on("change", applyFilters);
$("#resetFilters").on("click", () => {
  $("#searchInput").val("");
  $("#filterPriority").val("");
  applyFilters();
});

renderTasks(tasks);
applyFilters();

// Drag & drop
const syncFromDom = () => {
  const byId = new Map(tasks.map((task) => [task.id, task]));
  const next = [];

  ["todo", "doing", "done"].forEach((status) => {
    $(`#${status} .task-card`).each((_, el) => {
      const task = byId.get(Number($(el).data("id")));
      if (task) next.push({ ...task, status });
    });
  });

  tasks = next;
  saveTasks(tasks);
  updateCounts();
};

$(".task-list").sortable({
  connectWith: ".task-list",
  placeholder: "task-placeholder",
  tolerance: "pointer",
  stop: syncFromDom,
});