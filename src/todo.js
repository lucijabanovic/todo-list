export class Todo {
    constructor(title, description, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.priority = priority;
        this.checked = false;
        this.belongs = ["Inbox"];
    }
    
    // Getters
    getTitle() {return this.title;}
    getDescription() {return this.description;}
    getDueDate() {return this.dueDate;}
    getPriority() {return this.priority;}
    isChecked() {return this.checked;}
    getBelongings() {return this.belongs;}

    // Setters
    setTitle(newTitle) {this.title = newTitle;}
    setDescription(newDescription) {this.description = newDescription;}
    setDueDate(newDueDate) {this.dueDate = newDueDate;}
    setPriority(newPriority) {this.priority = newPriority;}
    check() {this.checked = true;}

    // Other methods
    addBelonging(belonging) {this.belongs.push(belonging);}

    clearBelongings() {
        this.belongs = [];
    }

    // removeBelonging(belonging) {
    //     const index = this.belongs.indexOf(belonging);
    //     if (index !== -1) this.belongs.splice(index, 1);
    // }
}