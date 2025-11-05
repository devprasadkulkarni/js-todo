const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

// Add task
addBtn.addEventListener("click", () => {
  const task = input.value.trim();

  if (task === "") {
    alert("Please enter a task!");
    return;
  }

  // create new list item
  const li = document.createElement("li");
  li.textContent = task;

  // create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");

  // append delete button to li
  li.appendChild(deleteBtn);
  list.appendChild(li);

  // clear input
  input.value = "";

  // delete task on click
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation(); // prevent triggering completed toggle
    li.remove();
  });

  // toggle completed state
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });
});
