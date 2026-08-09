let todo = JSON.parse(localStorage.getItem("todo")) || [];


let input = document.querySelector("#todoinput");

let addButton = document.querySelector("#addButton");

let todoList = document.querySelector("#todoList");

let clearButton = document.querySelector("#clearButton");




function saveTodo() {

    localStorage.setItem("todo", JSON.stringify(todo));

}



function showTasks() {

    todoList.innerHTML = "";

    for (let i = 0; i < todo.length; i++) {

        createTodo(todo[i], i);

    }

}





function createTodo(task, index) {

    let li = document.createElement("li");


    /* Task Text */

    let taskText = document.createElement("span");

    taskText.innerText = task;


    /* Complete Task */

    taskText.addEventListener("click", function () {

        taskText.classList.toggle("completed");

    });



    /* Buttons Container */

    let buttonContainer = document.createElement("div");

    buttonContainer.classList.add("todo-buttons");



    /* Edit Button */

    let editButton = document.createElement("button");

    editButton.innerText = "Edit";

    editButton.classList.add("editButton");



    editButton.addEventListener("click", function () {

        let newTask = prompt(
            "Edit your task",
            task
        );


        if (newTask === null || newTask.trim() === "") {

            return;

        }


        todo[index] = newTask.trim();

        saveTodo();

        showTasks();

    });



    /* Delete Button */

    let deleteButton = document.createElement("button");

    deleteButton.innerText = "Delete";

    deleteButton.classList.add("deleteButton");



    deleteButton.addEventListener("click", function () {

        todo.splice(index, 1);

        saveTodo();

        showTasks();

    });



    /* Add Buttons */

    buttonContainer.appendChild(editButton);

    buttonContainer.appendChild(deleteButton);



    /* Add to LI */

    li.appendChild(taskText);

    li.appendChild(buttonContainer);



    /* Add LI to UL */

    todoList.appendChild(li);

}



function addTask() {

    let task = input.value.trim();


    if (task === "") {

        alert("Please enter your task");

        return;

    }


    todo.push(task);

    saveTodo();

    showTasks();


    input.value = "";

    input.focus();

}



addButton.addEventListener("click", function () {

    addTask();

});




input.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {

        addTask();

    }

});




clearButton.addEventListener("click", function () {

    if (todo.length === 0) {

        alert("No tasks to clear");

        return;

    }


    let confirmClear = confirm(
        "Are you sure you want to delete all tasks?"
    );


    if (confirmClear) {

        todo = [];

        localStorage.removeItem("todo");

        showTasks();

    }

});



showTasks();