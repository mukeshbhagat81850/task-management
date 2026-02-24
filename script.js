let add = document.querySelector("#task_btn");
let input = document.querySelector("#task_inp");
let container = document.querySelector("#task_container");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// 🔹 Page load hone par tasks show karo
window.addEventListener("DOMContentLoaded", function () {
  renderTasks();
});

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {

  container.innerHTML = "";

  if (tasks.length === 0) {
    container.innerHTML = `<p id="empty_msg">No Task Added yet ...</p>`;
    return;
  }

  tasks.forEach(function (task, index) {

    let taskDiv = document.createElement("div");
    taskDiv.classList.add("task-item");

    let taskText = document.createElement("p");
    taskText.textContent = task;

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });

    taskDiv.appendChild(taskText);
    taskDiv.appendChild(deleteBtn);
    container.appendChild(taskDiv);
  });
}

function addTask() {

  if (input.value.trim() === "") {
    alert("Please enter a task");
    return;
  }

  tasks.push(input.value.trim());
  saveTasks();
  renderTasks();

  input.value = "";
}

add.addEventListener("click", addTask);

input.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTask();
  }
});
