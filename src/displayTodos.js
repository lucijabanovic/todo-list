import { openEditor } from "./editorWindow.js";
import { format, parse } from "date-fns";
import { saveTodos, storageAvailable } from "./storage.js";

export const displayTodos = (activeTab, todoList, projectTabs) => {

    console.log(todoList);

    let title = document.querySelector("#content > h1");
    let todos = document.querySelector("#todos");

    title.textContent = activeTab;

    todos.innerHTML = "";

    for (let todoItem of todoList) {
        if (todoItem.getBelongings().includes(activeTab)) {
            let li = document.createElement("li");
            let btn = document.createElement("button");
            btn.classList.add(`${todoItem.getPriority()}`);

            let checkmark = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" 
                            viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" 
                            stroke-linecap="round" stroke-linejoin="round" class="icon icon-tabler 
                            icons-tabler-outline icon-tabler-check"><path stroke="none" d="M0 0h24v24H0z" 
                            fill="none"/><path d="M5 12l5 5l10 -10" /></svg>`

            let checkmarkWrapper = document.createElement("div");
            checkmarkWrapper.innerHTML = checkmark;
            btn.appendChild(checkmarkWrapper.firstElementChild);
            if (todoItem.isChecked()) {
                btn.firstElementChild.classList.add("checked");
            }

            let text = document.createElement("div");
            text.classList.add("text");

            li.appendChild(btn);
            li.appendChild(text);

            let h2 = document.createElement("h2");
            h2.textContent = todoItem.getTitle();

            let description = document.createElement("p");
            description.classList.add("description");
            description.textContent = todoItem.getDescription();

            let date = document.createElement("p");
            date.classList.add("date");

            let dateIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" 
                            viewBox="0 0 24 24" fill="#464646" class="icon icon-tabler 
                            icons-tabler-filled icon-tabler-calendar-event"><path stroke="none" 
                            d="M0 0h24v24H0z" fill="none"/><path d="M16 2a1 1 0 0 1 .993 .883l.007 
                            .117v1h1a3 3 0 0 1 2.995 2.824l.005 .176v12a3 3 0 0 1 -2.824 2.995l-.176 
                            .005h-12a3 3 0 0 1 -2.995 -2.824l-.005 -.176v-12a3 3 0 0 1 2.824 -2.995l.176 
                            -.005h1v-1a1 1 0 0 1 1.993 -.117l.007 .117v1h6v-1a1 1 0 0 1 1 -1m3 
                            7h-14v9.625c0 .705 .386 1.286 .883 1.366l.117 .009h12c.513 0 .936 -.53 
                            .993 -1.215l.007 -.16z" /></svg>`

            const dateWrapper = document.createElement("div");
            dateWrapper.innerHTML = dateIcon;

            let dateText = document.createElement("span");
            let dateObject = parse(todoItem.getDueDate(), "yyyy-MM-dd", new Date());
            let dateFormatted = format(dateObject, "EEE, MMM d");
            dateText.textContent = dateFormatted;
            date.appendChild(dateWrapper);
            date.appendChild(dateText);

            text.appendChild(h2);
            text.appendChild(description);
            text.appendChild(date);

            let listBtns = document.createElement("div");
            listBtns.classList.add("list-btns");

            let editSVG = `<svg id="edit-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
                        viewBox="0 0 24 24" fill="none" stroke="#464646" stroke-width="1" 
                        stroke-linecap="round" stroke-linejoin="round" class="edit icon icon-tabler 
                        icons-tabler-outline icon-tabler-edit"><path stroke="none" d="M0 0h24v24H0z" 
                        fill="none"/><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1" />
                        <path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415" />
                        <path d="M16 5l3 3" /></svg>`

            const editWrapper = document.createElement("div");
            editWrapper.innerHTML = editSVG;
            listBtns.appendChild(editWrapper);

            let trashSVG = `<svg xmlns="http://www.w3.org/2000/svg" 
                        width="24" height="24" viewBox="0 0 24 24" 
                        fill="none" stroke="#464646" stroke-width="1"
                        stroke-linecap="round" stroke-linejoin="round" class="edit icon 
                        icon-tabler icons-tabler-outline icon-tabler-trash">
                        <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                        <path d="M4 7l16 0" /><path d="M10 11l0 6" />
                        <path d="M14 11l0 6" /><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                        <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" /></svg>`

            const trashWrapper = document.createElement("div");
            trashWrapper.innerHTML = trashSVG;
            listBtns.appendChild(trashWrapper);

            trashWrapper.addEventListener("click", () => {
                li.remove();
                const index = todoList.indexOf(todoItem);
                if (index !== -1) todoList.splice(index, 1);
                if (storageAvailable("localStorage")) {
                    saveTodos(todoList);
                }
            });

            editWrapper.addEventListener("click", ()=> {
                const addTaskBtn = document.querySelector("#add-task");
                let addTaskModal = openEditor(activeTab, projectTabs, todoList, todoItem);
                li.before(addTaskModal);
                if (li.nextElementSibling) {
                    li.nextElementSibling.classList.add("top-border");
                }
                li.remove();
                if (addTaskBtn) addTaskBtn.remove();
            });

            btn.addEventListener("click", ()=> {
                if (!todoItem.isChecked()) {
                    h2.classList.add("crossed");
                    btn.firstElementChild.classList.add("checked");
                    todoItem.check();
                    setTimeout(()=> {
                        li.remove();
                        todoItem.clearBelongings();
                        todoItem.addBelonging("Completed");
                        if (storageAvailable("localStorage")) {
                            saveTodos(todoList);
                        }
                    }, 1000);
                }
            });

            if (!todoItem.isChecked()) {
                li.appendChild(listBtns);
            }
            todos.appendChild(li);
        }
    }
};