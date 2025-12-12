// navbar
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});


const task = document.getElementById("task");
const todosContainer = document.querySelector(".todos");

// Get the Add to task button and add an eventlistener
document.getElementById("add-btn").addEventListener("click", addTask);

function addTask() {
  if (!task.value) {
    alert("no text");
  } else {
    const li = document.createElement("li");
    li.classList.add("todo");
    li.innerHTML = ` <p class="text">
                         <span class="task">${task.value}</span>
                   </p>
                    <span id="delete"><i class="fas fa-trash"></i></span>`;

    todosContainer.append(li);
    task.value = "";

    // NOTE IF YOU DON'T ADD YOUR EVEN LISTENER TO THE BUTTONS NOW AND TRY TO DO THIS OUTSIDE THIS BLOCK, YOUR FUNCTION MIGHT NOT WORK
    document.querySelectorAll("#delete").forEach((btn) => {
      btn.addEventListener("click", deleteTask);
    });

    document.querySelectorAll(".todo").forEach((btn) => {
        btn.addEventListener("click", markTaskCompleted)
    });
  }
}

function deleteTask() {
  this.parentElement.remove();
}

function markTaskCompleted() {
   this.firstElementChild.classList.toggle("completed")
}