const tasks = [];

function addTask(task) {
  if (!task || task.trim() === "") {
    console.log("Error: Cannot add an empty task.");
    return;
  }

  const isDuplicate = tasks.some(
    (existing) => existing === task || existing === `[Done] ${task}`
  );

  if (isDuplicate) {
    console.log(`Error: The task "${task}" already exists in the list.`);
    return;
  }

  tasks.push(task);
  console.log(`Added: "${task}"`);
}

function isValidIndex(index) {
  return Number.isInteger(index) && index >= 0 && index < tasks.length;
}

function markDone(index) {
  if (!isValidIndex(index)) {
    console.log(`Error: Invalid index (${index}). Cannot mark task as done.`);
    return;
  }

  if (!tasks[index].startsWith("[Done] ")) {
    tasks[index] = `[Done] ${tasks[index]}`;
    console.log(`Marked done: "${tasks[index]}"`);
  } else {
    console.log(`Task at index ${index} is already marked as done.`);
  }
}

function updateTask(index, newText) {
  if (!isValidIndex(index)) {
    console.log(`Error: Invalid index (${index}). Cannot update task.`);
    return;
  }

  if (!newText || newText.trim() === "") {
    console.log("Error: New task text cannot be empty.");
    return;
  }

  const oldTask = tasks[index];
  tasks[index] = newText;
  console.log(`Updated "${oldTask}" to "${newText}"`);
}

function countPending() {
  let pending = 0;
  for (let i = 0; i < tasks.length; i++) {
    if (!tasks[i].startsWith("[Done] ")) {
      pending++;
    }
  }
  return pending;
}

function clearTasks() {
  tasks.length = 0;
  console.log("All tasks have been cleared.");
}

addTask("Complete JS Lab");
addTask("Read Chapter 4");
addTask("Buy groceries");
addTask("Prepare presentation");
addTask("Read Chapter 4");
addTask("");

markDone(0);
markDone(2);
markDone(10);

updateTask(1, "Read Chapters 4 and 5");
updateTask(-1, "Invalid update");

console.log("Updated Tasks:", tasks);

const pendingCount = countPending();
console.log(`Pending tasks remaining: ${pendingCount}`);

clearTasks();
console.log("Tasks after clearing:", tasks);