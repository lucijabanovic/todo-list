import { openEditor } from "./editorWindow.js";
import { displayTodos } from "./displayTodos.js";
import { storageAvailable, saveTodos, saveProjects, loadProjects, loadTodos } from "./storage.js";
import "./style.css";

const sidebarIcon = document.querySelector("#sidebar-icon");
const sidebar = document.querySelector("#sidebar");
const tabs = document.querySelector("#tabs");
const chevron = document.querySelector("#chevron-icon");
const projects = document.querySelector("#project-list");
const addBtn = document.querySelector("#add-project-icon");
const content = document.querySelector("#content");
const inboxTab = document.querySelector("#inbox-tab");
const addTask = document.querySelector("#add-task");
const addTab = document.querySelector("#add-tab");
let activeTab = "Inbox";
let projectTabs = loadProjects();
let allTabs = ["Inbox", "Today", "Upcoming", "Completed", ...projectTabs.filter(p => p !== "Inbox")];
let todoList = loadTodos();

const trashIcon = `<svg class="trash-icon" xmlns="http://www.w3.org/2000/svg" 
                    width="18" height="18" viewBox="0 0 24 24" 
                    fill="none" stroke="currentColor" stroke-width="2"
                    stroke-linecap="round" stroke-linejoin="round" class="icon 
                    icon-tabler icons-tabler-outline icon-tabler-trash">
                    <path stroke="none" d="M0 0h24v24H0z" fill="none"/>
                    <path d="M4 7l16 0" /><path d="M10 11l0 6" />
                    <path d="M14 11l0 6" /><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12" />
                    <path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3" /></svg>`

displayTodos(activeTab, todoList, projectTabs);

let tabsHidden = false;

sidebarIcon.addEventListener("click", () => {
    sidebar.classList.toggle("closed");
    sidebarIcon.classList.toggle("left");
    if (tabsHidden == true) {
        setTimeout(() => {
            tabs.classList.toggle("hide");
        }, 150);
    } else {
        tabs.classList.toggle("hide");
    }
    tabsHidden = !tabsHidden;
});

chevron.addEventListener("click", () => {
    chevron.classList.toggle("rotate");
    projects.classList.toggle("projects-hidden");
});

if (projectTabs.length != 0) {
    for(let project of projectTabs) {
        if (project != "Inbox") {
            function randomRGB() {
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);
                return `rgb(${r}, ${g}, ${b})`;
            }

            let listItem = document.createElement("li");
            listItem.classList.add("tab");
            let text = document.createElement("p");
            text.textContent = project;

            const bulletIcon = `<svg class="bullet" xmlns="http://www.w3.org/2000/svg" 
                                width="18" height="18" viewBox="0 0 24 24" fill="${randomRGB()}" 
                                class="icon icon-tabler icons-tabler-filled icon-tabler-capsule-horizontal">
                                <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 5h-6a7 7 0 1 0 0 
                                14h6a7 7 0 0 0 7 -7l-.007 -.303a7 7 0 0 0 -6.993 -6.697z" /></svg>`

            listItem.innerHTML = bulletIcon;
            listItem.appendChild(text);
            projects.appendChild(listItem);

            const trashWrapper = document.createElement("div");
            trashWrapper.innerHTML = trashIcon;

            const trashElement = trashWrapper.firstElementChild;
            listItem.appendChild(trashElement);
            
            trashElement.addEventListener("click", (e) => {
                e.stopPropagation();
                projects.removeChild(listItem);
                todoList = todoList.filter(item => !item.getBelongings().includes(text.textContent));
                projectTabs = projectTabs.filter(project => project != text.textContent);
                
                allTabs = allTabs.filter(tab => tab != text.textContent);
                activeTab = "Inbox";

                if (storageAvailable("localStorage")) {
                    saveTodos(todoList);
                    saveProjects(projectTabs);
                }
                
                document.querySelectorAll(".tab").forEach((el) => {
                    el.classList.remove("active");
                });

                inboxTab.classList.add("active");

                displayTodos(activeTab, todoList, projectTabs);
            });
        }
    }
}

addBtn.addEventListener("click", () => {
    chevron.classList.add("rotate");
    projects.classList.remove("projects-hidden");

    function randomRGB() {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    }

    let listItem = document.createElement("li");
    listItem.classList.add("tab");
    let nameInput = document.createElement("input");
    const bulletIcon = `<svg class="bullet" xmlns="http://www.w3.org/2000/svg" 
                            width="18" height="18" viewBox="0 0 24 24" fill="${randomRGB()}" 
                            class="icon icon-tabler icons-tabler-filled icon-tabler-capsule-horizontal">
                            <path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M15 5h-6a7 7 0 1 0 0 
                            14h6a7 7 0 0 0 7 -7l-.007 -.303a7 7 0 0 0 -6.993 -6.697z" /></svg>`

    listItem.innerHTML = bulletIcon;
    listItem.appendChild(nameInput);
    projects.appendChild(listItem);
    nameInput.focus();

    nameInput.addEventListener("keydown", (e) => {
        if (e.key == "Enter" || e.key == "Tab") {
            nameInput.blur();
        }
    });

    nameInput.addEventListener("blur", () => {
        let text = document.createElement("p");
        text.textContent = nameInput.value;
        if (nameInput.value == '') {
            projects.removeChild(listItem);
        } else {
            listItem.removeChild(nameInput);
            listItem.appendChild(text);
            
            const trashWrapper = document.createElement("div");
            trashWrapper.innerHTML = trashIcon;

            const trashElement = trashWrapper.firstElementChild;
            listItem.appendChild(trashElement);
            
            trashElement.addEventListener("click", (e) => {
                e.stopPropagation();
                projects.removeChild(listItem);
                todoList = todoList.filter(item => !item.getBelongings().includes(text.textContent));
                projectTabs = projectTabs.filter(project => project != text.textContent);
                if (storageAvailable("localStorage")) {
                    saveTodos(todoList);
                    saveProjects(projectTabs);
                }
                
                allTabs = allTabs.filter(tab => tab != text.textContent);
                activeTab = "Inbox";
                
                document.querySelectorAll(".tab").forEach((el) => {
                    el.classList.remove("active");
                });

                inboxTab.classList.add("active");

                displayTodos(activeTab, todoList, projectTabs);
            });

            document.querySelectorAll(".tab").forEach((el) => {
                el.classList.remove("active");
            });

            listItem.classList.add("active");
            activeTab = text.textContent;
            displayTodos(activeTab, todoList, projectTabs);

            if (activeTab == "Today" || activeTab == "Upcoming" || activeTab == "Completed") {
                addTask.classList.remove("visible");
                addTask.classList.add("hidden");
            } else {
                addTask.classList.remove("hidden");
                addTask.classList.add("visible");
            }

            projectTabs.push(text.textContent);
            allTabs.push(text.textContent);
            if (storageAvailable("localStorage")) {
                saveProjects(projectTabs);
            }
        }
    });
});

sidebar.addEventListener("click", (e) => {
    const clickedTab = e.target.closest(".tab");
    if (!clickedTab) return;

    document.querySelectorAll(".tab").forEach((el) => {
        el.classList.remove("active");
    });

    clickedTab.classList.add("active");
    activeTab = clickedTab.children[1].textContent;
    displayTodos(activeTab, todoList, projectTabs);
    if (activeTab == "Today" || activeTab == "Upcoming" || activeTab == "Completed") {
        addTask.classList.remove("visible");
        addTask.classList.add("hidden");
    } else {
        addTask.classList.remove("hidden");
        addTask.classList.add("visible");
    }
});

addTab.addEventListener("click", () => {
    if (content.lastElementChild == addTask && activeTab != "Today" && activeTab != "Upcoming" && activeTab != "Completed") {
        let addTaskModal = openEditor(activeTab, projectTabs, todoList);
        addTask.before(addTaskModal);
        content.removeChild(addTask);
    }
});

addTask.addEventListener("click", () => {
    let addTaskModal = openEditor(activeTab, projectTabs, todoList);
    addTask.before(addTaskModal);
    content.removeChild(addTask);
});

