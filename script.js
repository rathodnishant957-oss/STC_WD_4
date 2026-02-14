let appData = JSON.parse(localStorage.getItem("taskApp")) || {
    lists: [],
    selectedListId: null
};

function save() {
    localStorage.setItem("taskApp", JSON.stringify(appData));
}



function addList() {
    const nameInput = document.getElementById("newListName");
    const name = nameInput.value.trim();
    if (!name) return;

    appData.lists.push({
        id: Date.now(),
        name: name,
        tasks: []
    });

    nameInput.value = "";
    save();
    renderLists();
}

function deleteList(id) {
    appData.lists = appData.lists.filter(list => list.id !== id);

    if (appData.selectedListId === id) {
        appData.selectedListId = null;
    }

    save();
    renderLists();
    renderTasks();
}

function editList(id) {
    const list = appData.lists.find(l => l.id === id);
    const newName = prompt("Edit list name:", list.name);

    if (newName !== null && newName.trim() !== "") {
        list.name = newName.trim();
        save();
        renderLists();
    }
}

function selectList(id) {
    appData.selectedListId = id;
    save();
    renderLists();
    renderTasks();
}

function renderLists() {
    const container = document.getElementById("listsContainer");
    container.innerHTML = "";

    appData.lists.forEach(list => {
        const div = document.createElement("div");
        div.className = "list-item";
        if (list.id === appData.selectedListId) {
            div.classList.add("active");
        }

        div.innerHTML = `
            <span onclick="selectList(${list.id})">${list.name}</span>
            <button onclick="editList(${list.id})">✏️</button>
            <button onclick="deleteList(${list.id})">🗑</button>
        `;

        container.appendChild(div);
    });

    const selected = appData.lists.find(l => l.id === appData.selectedListId);
    document.getElementById("currentListTitle").textContent =
        selected ? selected.name : "Select a List";

    document.getElementById("taskSection").style.display =
        selected ? "flex" : "none";
}



function addTask() {
    const selected = appData.lists.find(l => l.id === appData.selectedListId);
    if (!selected) return;

    const text = document.getElementById("taskText").value.trim();
    const date = document.getElementById("taskDate").value;
    const time = document.getElementById("taskTime").value;

    if (!text) return;

    selected.tasks.push({
        id: Date.now(),
        text,
        date,
        time,
        completed: false
    });

    document.getElementById("taskText").value = "";
    document.getElementById("taskDate").value = "";
    document.getElementById("taskTime").value = "";

    save();
    renderTasks();
}

function renderTasks() {
    const container = document.getElementById("tasksContainer");
    container.innerHTML = "";

    const selected = appData.lists.find(l => l.id === appData.selectedListId);
    if (!selected) return;

    selected.tasks.forEach(task => {
        const div = document.createElement("div");
        div.className = "task";
        if (task.completed) div.classList.add("completed");

        div.innerHTML = `
            <div>
                <div class="task-text">${task.text}</div>
                <div class="task-details">
                    ${task.date ? "📅 " + task.date : ""}
                    ${task.time ? " ⏰ " + task.time : ""}
                </div>
            </div>
            <div class="task-actions">
                <button onclick="toggleTask(${task.id})">✓</button>
                <button onclick="editTask(${task.id})">✏️</button>
                <button onclick="deleteTask(${task.id})">🗑</button>
            </div>
        `;

        container.appendChild(div);
    });
}

function toggleTask(id) {
    const selected = appData.lists.find(l => l.id === appData.selectedListId);
    const task = selected.tasks.find(t => t.id === id);
    task.completed = !task.completed;
    save();
    renderTasks();
}

function deleteTask(id) {
    const selected = appData.lists.find(l => l.id === appData.selectedListId);
    selected.tasks = selected.tasks.filter(t => t.id !== id);
    save();
    renderTasks();
}

function editTask(id) {
    const selected = appData.lists.find(l => l.id === appData.selectedListId);
    const task = selected.tasks.find(t => t.id === id);

    const newText = prompt("Edit task name:", task.text);
    if (newText !== null && newText.trim() !== "") {
        task.text = newText.trim();
    }

    const newDate = prompt("Edit date (YYYY-MM-DD):", task.date);
    if (newDate !== null) {
        task.date = newDate;
    }

    const newTime = prompt("Edit time (HH:MM):", task.time);
    if (newTime !== null) {
        task.time = newTime;
    }

    save();
    renderTasks();
}


document.getElementById("addListBtn").addEventListener("click", addList);
document.getElementById("addTaskBtn").addEventListener("click", addTask);



renderLists();
renderTasks();
