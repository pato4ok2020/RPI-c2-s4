const list = document.getElementById("myUL");
const myDIV = document.getElementById("myDIV");

const promptNewTaskText = () => {
    let newTaskText = prompt("Введите текст подзадачи");
    if (!newTaskText) {
        alert("Введите хоть что-нибудь!");
        return;
    }
    newTaskText = newTaskText.trim();
    if (!newTaskText) {
        alert("Введите хоть что-нибудь!");
        return;
    }
    return newTaskText;
};

const createEditSpan = () => {
    const editSpan = document.createElement("span");
    editSpan.className = "edit";
    editSpan.textContent = "✎";
    editSpan.addEventListener("click", (e) => {
        const newTaskText = promptNewTaskText();
        const li = e.target.parentElement;
        li.querySelector(".text").textContent = newTaskText;
    });
    return editSpan;
};

const createCloseSpan = () => {
    const closeSpan = document.createElement("span");
    closeSpan.className = "close";
    closeSpan.textContent = "\u00D7";
    closeSpan.addEventListener("click", (e) => {
        const li = e.target.parentElement;
        li.remove();
    });
    return closeSpan;
};

const createAddSpan = () => {
    const addSpan = document.createElement("span");
    addSpan.className = "add";
    addSpan.textContent = "+";

    addSpan.addEventListener("click", (e) => {
        const newTaskText = promptNewTaskText();
        const parentLi = e.target.parentElement;

        let sublist = parentLi.querySelector(".sublist");
        if (!sublist) {
            sublist = document.createElement("ul");
            sublist.className = "sublist";
            parentLi.appendChild(sublist);
        }

        sublist.appendChild(createTask(newTaskText));
    });

    return addSpan;
};

const createTask = (text) => {
    const task = document.createElement("li");

    const textSpan = document.createElement("span");
    textSpan.textContent = text;
    textSpan.className = "text";
    task.appendChild(textSpan);

    const editSpan = createEditSpan();
    task.appendChild(editSpan);

    const closeSpan = createCloseSpan();
    task.appendChild(closeSpan);

    const addSpan = createAddSpan();
    task.appendChild(addSpan);

    return task;
};

const toggleTaskRecursive = (task, isChecked) => {
    task.classList.toggle("checked", isChecked);
    const subtasks = task.querySelectorAll(".sublist > li");
    subtasks.forEach((subtask) => {
        toggleTaskRecursive(subtask, isChecked);
    });
};

const updateParents = (task) => {
    const parentSublist = task.parentElement;

    if (!parentSublist.classList.contains("sublist")) {
        return;
    }

    const parentTask = parentSublist.parentElement;
    const childTasks = parentSublist.querySelectorAll("li");
    const allChecked = [...childTasks].every((child) => child.classList.contains("checked"));
    parentTask.classList.toggle("checked", allChecked);
    updateParents(parentTask);
};

list.addEventListener("click", (e) => {
    if (e.target.tagName === "LI") {
        const li = e.target;
        const shouldCheck = !li.classList.contains("checked");
        toggleTaskRecursive(li, shouldCheck);
        updateParents(li);
    }
});

myDIV.addEventListener("submit", (e) => {
    e.preventDefault();

    const inputValue = document.getElementById("myInput").value;
    if (inputValue === "") {
        alert("You must write something!");
    } else {
        list.appendChild(createTask(inputValue));
    }
    document.getElementById("myInput").value = "";
});
