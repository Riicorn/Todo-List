document.addEventListener('DOMContentLoaded', function () {

    let inputText = document.getElementById('inputText');
    let btn = document.getElementById('btn');
    let taskcontain = document.getElementById('taskcontain');
    let allTasks = [];

    // Load saved tasks
    let storeTasks = localStorage.getItem("task");
    if (storeTasks) {
        allTasks = JSON.parse(storeTasks);
    }
    render();

    function licreate(taskObj, index) {

        let li = document.createElement("li");
        li.textContent = taskObj.task;
        taskcontain.appendChild(li);
    // EDIT BUTTON
        let edit = document.createElement("button");
        edit.textContent = " Edit";
        li.appendChild(edit);

        edit.addEventListener("click", function () {
            let newTask = prompt("Edit your task:", taskObj.task);
            if (newTask !== null && newTask.trim() !== "") {
                allTasks[index].task = newTask;
                localStorage.setItem("task", JSON.stringify(allTasks));
                render();
            }
        });
        let del = document.createElement("button");
        del.textContent =" Delete";
        li.appendChild(del);


        // Delete task
        del.addEventListener('click', function () {
            allTasks.splice(index, 1);
            localStorage.setItem
            ("task", JSON.stringify(allTasks));
            render();

        });

    }

    function render() {
        taskcontain.innerHTML = "";   // clear old list
        allTasks.forEach(function (taskObj, index) {
            licreate(taskObj, index);
        });
    }

    btn.addEventListener('click', function () {

        let task = inputText.value;

        if (task.trim() === "") {
            alert("Error! >_<  Write Something Honey...");
            return;
        }

        let objectTask = {
            task: task,
            isComplete: false
        };

        allTasks.push(objectTask);
        localStorage.setItem("task", JSON.stringify(allTasks));

        inputText.value = "";
        render();
    });

});



//  Js code