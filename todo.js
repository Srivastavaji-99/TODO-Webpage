let todoList = [];
display();

//  Store list one by one in my todoList.

function addList() {
  let inputElements = document.querySelector("#input-btn");
  let text = inputElements.value;
  if (text === "") return;
  todoList.push(text);
  inputElements.value = "";
  display();
}

  // display my create list

function display() {
  let ListContainer = document.querySelector("#task-side");

  let newHtml = "";
  for (let i = 0; i < todoList.length; i++) {
    newHtml += `
    <div class="task">
    <div class="left">
    <input type="checkbox" onclick="completTask(this)">
    <span id="task-bar">${todoList[i]}<span>
    </div>
    <button class="delete-btn" onclick="todoList.splice(${i}, 1); display();">Delete</button>  
    </div>  
    `;
  }

  ListContainer.innerHTML = newHtml;
}

    // if checked the box then css apply on text   

function completTask(checkbox) {
  let taskMark = checkbox.nextElementSibling;
  taskMark.classList.toggle("active");
}

  //  This is for completed achor tag   

function showCompletedTask() {
  let tasks = document.querySelectorAll(".task");
  tasks.forEach((task) => {
    let checkbox = task.querySelector("input");
    if (checkbox.checked) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}

  // This is for active achor tag 
function showActiveTask() {
  let tasks = document.querySelectorAll(".task");
  tasks.forEach((task) => {
    let checkbox = task.querySelector("input");
    if (!checkbox.checked) {
      task.style.display = "flex";
    } else {
      task.style.display = "none";
    }
  });
}
