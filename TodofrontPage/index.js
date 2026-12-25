const searchForm = document.getElementById("search-books");
const searchInput = searchForm.search;
const ulTag = document.querySelector("#book-list ul");

/* search button */

searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
});

searchInput.addEventListener("input", (event) => {
    const searchValue = event.target.value.toLowerCase();
    const books = ulTag.getElementsByTagName("li");

    Array.from(books).forEach((book) => {
        const bookName = book.querySelector(".name").textContent.toLowerCase();
        if (bookName.includes(searchValue)) {
            book.style.display = "";
        } else {
            book.style.display = "none";
        }
    });
});
console.log(searchForm);
console.log(searchInput);
console.log(ulTag);

/* delete button */


const ul = document.querySelector("#book-list ul");

ulTag.addEventListener("click",(event) =>{

    console.log(event);
    if(event.target.className === "delete"){
        let liTag =event.target.parentElement;
        liTag.remove();
    }
})


const form = document.getElementById("add-Task");
  console.log(form);

  form.addEventListener("submit", (event)=>{
    event.preventDefault();
    
  })
/* Createtasks*/

function createTaskElement(text, categoryValue) {
    const li = document.createElement("li");
    li.dataset.category = categoryValue;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    const nameSpan = document.createElement("span");
    nameSpan.className = "name";
    nameSpan.textContent = text;

    const categorySpan = document.createElement("span");
    categorySpan.className = "category";
    categorySpan.textContent = categoryValue === "personal" ? "Personal" : "Work";

    const deleteBtn = document.createElement("span");
    deleteBtn.className = "delete";
    deleteBtn.textContent = "delete";

    li.append(checkbox, nameSpan, categorySpan, deleteBtn);
    return li;
}

/* add button */

addTaskForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = taskInput.value.trim();

    if (value === "") {
        taskInput.reportValidity();
        return;
    }                                                                                                                 

    const newTask = createTaskElement(value, taskCategory.value);
    taskList.appendChild(newTask);

    addTaskForm.reset();
    filterTasks();
});

/* storeage_key */
const STORAGE_KEY = "todo-dom.tasks";
let tasks = [];

function loadTasks() {
    const savedTasks = localStorage.getItem(STORAGE_KEY);

    if (savedTasks === null) {
        return [];
    }

    try {
        return JSON.parse(savedTasks);
    } catch (error) {
        console.error("Error loading tasks:", error);
        return [];
    }
}

tasks = loadTasks();
function saveTasks() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

function displayTasks() {
    taskList.innerHTML = "";

    const searchValue = findTaskInput.value.toLowerCase().trim();
    const filteredTasks = tasks.filter(function(task) {
        return task.name.toLowerCase().includes(searchValue);
    });

    
    if (filteredTasks.length === 0) {
        listMessage.textContent = tasks.length === 0
            ? "No tasks yet. Add one below."
            : "No tasks match your search.";

        return;
    }

    listMessage.textContent = "";

    
    filteredTasks.forEach(function(task) {
        const listItem = document.createElement("li");
        const label = document.createElement("label");
        label.className = "task";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;
        const taskName = document.createElement("span");
        taskName.textContent = task.name;
        taskName.className = task.completed ? "name completed" : "name";
        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.type = "button";
        deleteButton.className = "delete";
        label.appendChild(checkbox);
        label.appendChild(taskName);
        listItem.appendChild(label);
        listItem.appendChild(deleteButton);
        listItem.dataset.taskId = task.id;
        taskList.appendChild(listItem);
    });
}

