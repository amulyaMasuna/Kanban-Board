let today = document.querySelector(".today");
let tomorrow = document.querySelector(".tomorrow");
let later = document.querySelector(".later");
let inbox = document.querySelector(".inbox");

// localStorage.setItem('today', "<h1>Todo</h1>")
// localStorage.setItem('tomorrow', "<h1>Doing</h1>")
// localStorage.setItem('later', "<h1>Done</h1>")
// localStorage.setItem('inbox', `
//     <h1>Inbox</h1>
//     <form>
//       <input type="text" placeholder="Add a card" name="inbox" id="task-input" onclick="displayControls()" />
//       <br />
//       <div class="controls none">
//         <button type="button" class="add" onclick="addNewCard()">Add</button> 
//         <button type="button" class="cancel" onclick="clearInput()">Cancel</button>
//       </div>
//     </form>`);

today.innerHTML = localStorage.getItem('today');
tomorrow.innerHTML = localStorage.getItem('tomorrow');
later.innerHTML = localStorage.getItem('later');
inbox.innerHTML = localStorage.getItem('inbox');

addListener();

let taskInput = document.querySelector('#task-input');
let controls = document.querySelector('.controls');

function displayControls() {
  controls.classList.remove("none");
}

function clearInput() {
  taskInput.value = "";
  controls.classList.add('none');
}

function addNewCard() {
  console.log("Adding");
  let newTask = document.createElement('p');
  newTask.innerHTML = `${taskInput.value}`;
  newTask.draggable = 'true';
  newTask.className = 'task';
  inbox.append(newTask);
  localStorage.setItem('inbox', `${inbox.innerHTML}`);
  addListener();
}

function addListener() {
  let tasks = document.querySelectorAll('.task');
  tasks.forEach((val) => {
    val.addEventListener("dragstart", () => {
      val.classList.add("is-dragging");
    });
    val.addEventListener("dragend", () => {
      val.classList.remove("is-dragging");
      localStorage.setItem('today', `${document.querySelector('.today').innerHTML}`);
      localStorage.setItem('tomorrow', `${document.querySelector('.tomorrow').innerHTML}`);
      localStorage.setItem('later', `${document.querySelector('.later').innerHTML}`);
      localStorage.setItem('inbox', `${inbox.innerHTML}`);
    });
  })
}

let lanes = document.querySelectorAll('.lane');

lanes.forEach((lane) => {
  let task;
  lane.addEventListener("dragover", (event) => {
    event.preventDefault();

    let currTask = document.querySelector('.is-dragging');
    let belowTask = getDragBelowElem(lane, event.clientY);

    if(!belowTask) lane.append(currTask);
    else lane.insertBefore(currTask, belowTask);
  })
})

function getDragBelowElem(container, y) {
  console.log(container);
  const draggableElems = [...container.querySelectorAll(".task:not(.is-dragging)")];

  console.log(draggableElems);

  return draggableElems.reduce((closest, child) => {
    const box = child.getBoundingClientRect();
    const offset = box.top - y;
    if(offset > 0 && offset < closest.offset) {
      closest["offset"] = offset;
      closest["element"] = child;
    };
    return closest;
  }, { offset: Number.POSITIVE_INFINITY }).element;
}

