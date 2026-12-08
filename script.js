


const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");
const counter = document.getElementById("counter");




const STORAGE_KEY = "todo-tasks";


function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    return [];
  }
}


function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

let tasks = loadTasks();




function addTask(text) {
  const task = {
    id: Date.now(),      
    text: text,          
    completed: false     
  };

  tasks.push(task);
  render();
}




function render() {
  saveTasks();

 
  taskList.innerHTML = "";

 
  tasks.forEach(function (task) {
    const li = document.createElement("li");
    li.className = "task-item";
    li.dataset.id = task.id;

    if (task.completed) {
      li.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.setAttribute("aria-label", "Mark task as completed: " + task.text);

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const deleteBtn = document.createElement("button");
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";
    deleteBtn.setAttribute("aria-label", "Delete task: " + task.text);

    li.append(checkbox, span, deleteBtn);
    taskList.appendChild(li);
  });

 
  emptyMessage.classList.toggle("hidden", tasks.length > 0);

  
  const remaining = tasks.filter(function (task) {
    return !task.completed;
  }).length;

  if (tasks.length === 0) {
    counter.textContent = "";
  } else {
    counter.textContent = remaining + " of " + tasks.length + " tasks left";
  }
}


taskForm.addEventListener("submit", function (event) {
  event.preventDefault();               

  const text = taskInput.value.trim();  
  if (text === "") {
    return;                          
  }

  addTask(text);
  taskInput.value = "";                
  taskInput.focus();                   
});

  
function toggleTask(id) {
  tasks = tasks.map(function (task) {
    if (task.id === id) {
      return { id: task.id, text: task.text, completed: !task.completed };
    }
    return task;
  });
  render();
}


function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });
  render();
}


taskList.addEventListener("click", function (event) {
  const li = event.target.closest(".task-item");
  if (!li) {
    return;
  }

  const id = Number(li.dataset.id);

  if (event.target.matches('input[type="checkbox"]')) {
    toggleTask(id);
  }

  if (event.target.matches(".delete-btn")) {
    deleteTask(id);
  }
});

render();