import { Todo } from "./todo.js";

export function storageAvailable(type) {
  let storage;
  try {
    storage = window[type];
    const x = "__storage_test__";
    storage.setItem(x, x);
    storage.removeItem(x);
    return true;
  } catch (e) {
    return (
      e instanceof DOMException &&
      e.name === "QuotaExceededError" &&
      // acknowledge QuotaExceededError only if there's something already stored
      storage &&
      storage.length !== 0
    );
  }
}

export function saveTodos(todoList) {
    localStorage.setItem("todoList", JSON.stringify(todoList));
}

export function saveProjects(projectTabs) {
    localStorage.setItem("projectTabs", JSON.stringify(projectTabs));
}

export function loadTodos() {
    const data = localStorage.getItem("todoList");
    if (!data) return [];
    return JSON.parse(data).map(obj => {
        const todo = new Todo(obj.title, obj.description, obj.dueDate, obj.priority);
        todo.checked = obj.checked;
        todo.belongs = obj.belongs;
        return todo;
    });
}

export function loadProjects() {
    const data = localStorage.getItem("projectTabs");
    return data ? JSON.parse(data) : ["Inbox"];
}
