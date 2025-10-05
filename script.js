// ====== TASK MANAGEMENT ======
const form = document.getElementById('taskForm');
const taskList = document.getElementById('taskList');
const resetBtn = document.getElementById('resetBtn');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

function renderTasks() {
  if (!taskList) return;
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement('li');
    li.innerHTML = `
      <strong>${task.title}</strong><br>
      ${task.desc}<br>
      <small>${task.time}</small><br>
      Progress: ${task.progress}%
      <button onclick="deleteTask(${index})">❌</button>
    `;
    taskList.appendChild(li);
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newTask = {
      title: document.getElementById('taskTitle').value,
      desc: document.getElementById('taskDesc').value,
      time: document.getElementById('taskTime').value,
      progress: document.getElementById('taskProgress').value || 0
    };
    tasks.push(newTask);
    renderTasks();
    form.reset();
  });
}

if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    form.reset();
  });
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
}

renderTasks();

// ====== PROGRESS DASHBOARD ======
const circle = document.getElementById('progressCircle');
const percent = document.getElementById('progressPercent');
const text = document.getElementById('progressText');

if (circle && tasks.length > 0) {
  const total = tasks.length;
  const completed = tasks.filter(t => t.progress >= 100).length;
  const average = Math.round(tasks.reduce((a,b) => a + Number(b.progress), 0) / total);
  const progress = average || 0;

  circle.style.background = `conic-gradient(#00bcd4 ${progress}%, #333 ${progress}%)`;
  percent.textContent = `${progress}%`;
  text.textContent = `You’ve completed ${completed}/${total} tasks.`;
}

// ====== REMAINDERS ======
const remainderList = document.getElementById('remainderList');
if (remainderList) {
  remainderList.innerHTML = "";
  tasks.forEach(task => {
    remainderList.innerHTML += `<li>${task.title} at ${task.time}</li>`;
  });
}
