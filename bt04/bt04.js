let defaultTodos = [
  { id: 1, title: "Quét nhà", completed: false },
  { id: 2, title: "Rửa bát", completed: false },
];

let todos = JSON.parse(localStorage.getItem("todos")) || defaultTodos;

let todoInput = document.getElementById("todo-input");
let addBtn = document.getElementById("add-btn");
let todoList = document.getElementById("todo-list");
let pendingCount = document.getElementById("pending-count");
let clearAllBtn = document.getElementById("clear-all-btn");

function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

function updatePendingCount() {
  let count = 0;
  for (let i = 0; i < todos.length; i++) {
    if (!todos[i].completed) {
      count = count + 1;
    }
  }
  pendingCount.innerText = "You have " + count + " pending tasks";
}

function renderTodos() {
  todoList.innerHTML = "";

  for (let i = 0; i < todos.length; i++) {
    let todo = todos[i];

    let li = document.createElement("li");
    li.className = todo.completed ? "todo-item completed" : "todo-item";

    let textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    textSpan.innerText = todo.title;

    textSpan.addEventListener("click", function () {
      let updatedTitle = prompt("Sửa nội dung công việc:", todo.title);
      if (updatedTitle !== null && updatedTitle.trim() !== "") {
        todo.title = updatedTitle.trim();
        saveTodos();
        renderTodos();
      }
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.innerText = "🗑";
    deleteBtn.setAttribute("aria-label", "Xóa công việc");

    deleteBtn.addEventListener("click", function () {
      todos.splice(i, 1);
      saveTodos();
      renderTodos();
    });

    li.appendChild(textSpan);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  }

  updatePendingCount();
}

function addTodo() {
  let title = todoInput.value.trim();
  if (title === "") {
    alert("Vui lòng nhập nội dung công việc!");
    return;
  }

  let newTodo = {
    id: Math.floor(Math.random() * 100000),
    title: title,
    completed: false,
  };

  todos.push(newTodo);
  saveTodos();
  todoInput.value = "";
  renderTodos();
}

addBtn.addEventListener("click", addTodo);

todoInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

clearAllBtn.addEventListener("click", function () {
  todos = [];
  saveTodos();
  renderTodos();
});

saveTodos();
renderTodos();