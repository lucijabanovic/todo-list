import "./style.css";

const sidebarIcon = document.querySelector("#sidebar-icon");
const sidebar = document.querySelector("#sidebar");
const tabs = document.querySelector("#tabs");
const chevron = document.querySelector("#chevron-icon");
const projects = document.querySelector("#project-list");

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