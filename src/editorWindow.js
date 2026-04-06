import { Todo } from "./todo.js";
import { storageAvailable, saveTodos, saveProjects, loadProjects, loadTodos } from "./storage.js";
import { parse, isWithinInterval, isToday, startOfDay, addDays } from "date-fns";
import { displayTodos } from "./displayTodos.js";

export const openEditor = (activeTab, projectTabs, todoList, todoItem) => {
    const content = document.querySelector("#content");
    const addTask = document.querySelector("#add-task");
    
    const editWindow = document.createElement("div");
    editWindow.setAttribute('id', 'edit-window');
    if (todoItem) {
        editWindow.classList.add("edit-mode");
    }

    const title = document.createElement("input");
    title.setAttribute('id', 'title');
    title.type = 'text';
    title.placeholder = 'Title';
    if (todoItem) {
        title.value = todoItem.getTitle();
    }

    const description = document.createElement("input");
    description.setAttribute('id', 'description');
    description.type = 'text';
    description.placeholder = 'Description';
    if (todoItem) {
        description.value = todoItem.getDescription();
    }

    const options = document.createElement("div");
    options.setAttribute('id', 'options');

    editWindow.appendChild(title);
    editWindow.appendChild(description);
    editWindow.appendChild(options);

    const selectButtons = document.createElement("div");
    selectButtons.setAttribute('id', 'select-buttons');

    const saveOptions = document.createElement("div");
    saveOptions.setAttribute('id', 'save-options');

    options.appendChild(selectButtons);
    options.appendChild(saveOptions);

    const selectDate = document.createElement("input");
    selectDate.setAttribute('id', 'select-date');
    selectDate.type = 'date';
    if (todoItem) {
        selectDate.value = todoItem.getDueDate();
    }

    const priorities = document.createElement("div");
    priorities.setAttribute('id', 'priorities');

    const selectProject = document.createElement("select");
    selectProject.name = 'projects';
    selectProject.setAttribute('id', 'select-project');
    if (todoItem || activeTab != "Inbox") {
        selectProject.disabled = true;
    }

    selectButtons.appendChild(selectDate);
    selectButtons.appendChild(priorities);
    selectButtons.appendChild(selectProject);

    let checkedPriority;
    if (todoItem) {
        checkedPriority = todoItem.getPriority();
    }
    function validate() {
        if (title.value.trim() != '' &&
            description.value.trim() != '' && 
            selectDate.value != '' && 
            checkedPriority) {
            saveButton.classList.add("enabled");
        } else {
            saveButton.classList.remove("enabled");
        }
    }

    const cancelButton = document.createElement("button");
    cancelButton.setAttribute('id', 'cancel');
    cancelButton.textContent = 'Cancel';

    cancelButton.addEventListener("click", () => {
        editWindow.remove();
        if (todoItem) {
            displayTodos(activeTab, todoList, projectTabs);
        }
        content.appendChild(addTask);
    });

    const saveButton = document.createElement("button");
    saveButton.setAttribute('id', 'save');
    saveButton.textContent = 'Save';
    if (todoItem) {
        saveButton.classList.add("enabled");
    }

    title.addEventListener("input", validate);
    description.addEventListener("input", validate);
    selectDate.addEventListener("input", validate);

    for(let i = 1; i < 4; i++) {
        let label = document.createElement("label");
        label.classList.add("radio");

        let labelInput = document.createElement("input");
        labelInput.type = 'radio';
        labelInput.name = 'priority';

        let span = document.createElement("span");
        span.setAttribute('id', `p${i}`);

        if (todoItem && todoItem.getPriority() == span.getAttribute("id")) {
            labelInput.checked = true;
        } 

        label.appendChild(labelInput);
        label.appendChild(span);

        labelInput.addEventListener("change", () => {
            checkedPriority = labelInput.nextElementSibling.id;
            validate();
        });

        priorities.appendChild(label);
    }

    for(let project of projectTabs) {
        let option = document.createElement("option");
        option.value = project;
        option.textContent = project;
        selectProject.appendChild(option);
    }

    selectProject.value = activeTab;

    saveButton.addEventListener("click", () => {
        if (title.value.trim() != '' &&
            description.value.trim() != '' && 
            selectDate.value != '' && 
            checkedPriority) {
                let selectedProject = selectProject.value;
                let dateObject = parse(selectDate.value, "yyyy-MM-dd", new Date());
                let todo = new Todo(title.value.trim(), description.value.trim(), selectDate.value, checkedPriority);

                if (!todo.getBelongings().includes(activeTab)) {
                    todo.addBelonging(activeTab);
                }
                if (!todo.getBelongings().includes(selectedProject)) {
                    todo.addBelonging(selectedProject);
                }

                const today = startOfDay(new Date());
                const oneWeekFromToday = addDays(today, 7);

                const isUpcomingWeek = isWithinInterval(dateObject, {
                    start: today,
                    end: oneWeekFromToday
                });

                if (isToday(dateObject)) {
                    todo.addBelonging("Today");
                }

                if (isUpcomingWeek) {
                    todo.addBelonging("Upcoming");
                }

                if (todoItem) {
                    const index = todoList.indexOf(todoItem);
                    if (index !== -1) todoList.splice(index, 1);
                    todoList.splice(index, 0, todo);
                } else {
                    todoList.push(todo);
                }
                
                if (storageAvailable("localStorage")) {
                    saveTodos(todoList);
                }
                
                displayTodos(activeTab, todoList, projectTabs);
                editWindow.remove();
                content.appendChild(addTask);
        }
    });

    saveOptions.appendChild(cancelButton);
    saveOptions.appendChild(saveButton);

    return editWindow;
};