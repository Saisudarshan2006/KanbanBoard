const addTaskButtons = document.querySelectorAll(".add-task-btn");

addTaskButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const column = btn.closest(".column");
    const input = column.querySelector(".new-task-input");
    const taskText = input.value.trim();
    if (taskText === "") return;

    const taskList = column.querySelector(".task-list");
    const task = document.createElement("div");
    task.classList.add("task");
    task.setAttribute("draggable", "true");
    task.textContent = taskText;
    taskList.appendChild(task);

    input.value = "";

    addDragAndDrop(task);
  });
});

// Drag & Drop
function addDragAndDrop(task) {
  task.addEventListener("dragstart", () => {
    task.classList.add("dragging");
  });

  task.addEventListener("dragend", () => {
    task.classList.remove("dragging");
  });
}

const taskLists = document.querySelectorAll(".task-list");

taskLists.forEach(list => {
  list.addEventListener("dragover", e => {
    e.preventDefault();
    const draggingTask = document.querySelector(".dragging");
    list.appendChild(draggingTask);
  });
});
