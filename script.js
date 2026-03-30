const inputBox = document.getElementById("input-box");
const list = document.getElementById("list");

// Supabase setup
const supabaseUrl = 'YOUR_SUPABASE_URL';
const supabaseKey = 'YOUR_SUPABASE_KEY';
const supabaseClient = supabase.createClient(supabaseUrl, supabaseKey);

// GET TASKS
async function getTasks() {
  const { data, error } = await supabaseClient
    .from('tasks')
    .select('*');

  if (error) {
    console.log(error);
    return;
  }

  list.innerHTML = "";

  data.forEach(task => {
  const li = document.createElement("li");

  // Apply "checked" style if completed
  if (task.completed) {
    li.classList.add("checked");
  }

  const span = document.createElement("span");
  span.textContent = task.text;

  // 👉 CLICK TO TOGGLE
  li.onclick = (e) => {
  // If clicked the delete button, do nothing
  if (e.target.tagName === "BUTTON") return;

  toggleTask(task);
};

  const btn = document.createElement("button");
  btn.textContent = "Delete";
  btn.onclick = () => deleteTask(task.id);

  li.appendChild(span);
  li.appendChild(btn);
  list.appendChild(li);
  });
}

// TOGGLE TASK
async function toggleTask(task) {
  const { error } = await supabaseClient
    .from('tasks')
    .update({ completed: !task.completed })
    .eq('id', task.id);

  if (error) {
    console.log(error);
    return;
  }

  getTasks(); // refresh UI
}

// ADD TASK
async function addTask(text) {
  console.log("Adding task:", text);

  const { error } = await supabaseClient
    .from('tasks')
    .insert([{ text: text, completed: false }]);

  if (error) {
    console.log(error);
    return;
  }

  getTasks();
}

// DELETE TASK
async function deleteTask(id) {
  await supabaseClient
    .from('tasks')
    .delete()
    .eq('id', id);

  getTasks();
}

// BUTTON CLICK
document.addEventListener("DOMContentLoaded", () => {
  const button = document.getElementById("addBtn");

  button.addEventListener("click", () => {
    console.log("Button clicked!");

    if (inputBox.value.trim() === "") {
      console.log("Empty input!");
      return;
    }

    addTask(inputBox.value);
    inputBox.value = "";
  });
});

// ENTER KEY
inputBox.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();

    if (inputBox.value.trim() === "") return;

    addTask(inputBox.value);
    inputBox.value = "";
  }
});

// INITIAL LOAD
getTasks();