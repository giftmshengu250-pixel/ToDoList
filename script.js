document.addEventListener("DOMContentLoaded", () => {

    const taskInput = document.getElementById("task-input");
    const addTaskBtn = document.getElementById("add-btn");
    const taskList = document.getElementById("task-list");
    const tagInput = document.getElementById("tag-input"); // Kazadi Addition (Tag Selection)

    // Load tasks from localStorage
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];



    // SAVE TASKS
    const saveTasks = () => {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    };



    // RENDER TASKS
    const renderTasks = (filter = "all") => {

        taskList.innerHTML = "";

        let filteredTasks = tasks;

        if (filter === "active") {
            filteredTasks = tasks.filter(task => !task.completed);
        }

        if (filter === "completed") {
            filteredTasks = tasks.filter(task => task.completed);
        }

        filteredTasks.forEach((task, index) => {

            const li = document.createElement("li");
            li.classList.add("task-item");

            if (task.completed) {
                li.classList.add("completed");
            }

            li.innerHTML = `
                <div class="task-content">
                    <span>${task.text}</span>                    
                    <div class="task-tag tag-${task.tag}">
                        ${task.tag}
                    </div> 
                </div>

                <div class="task-buttons">

                    <button class="complete-btn">
                        <i class="fa-solid fa-check"></i>
                    </button>

                    <button class="delete-btn">
                        <i class="fa-solid fa-trash"></i>
                    </button>

                </div>
            `; // Kazadi Addition (HTML Colour Tags Feature) - Added tag display in task item & added div with class text contentfor tag styling



            // COMPLETE TASK
            const completeBtn = li.querySelector(".complete-btn");

            completeBtn.addEventListener("click", () => {

                tasks[index].completed = !tasks[index].completed;

                saveTasks();

                renderTasks(filter);
            });



            // DELETE TASK
            const deleteBtn = li.querySelector(".delete-btn");

            deleteBtn.addEventListener("click", () => {

                tasks.splice(index, 1);

                saveTasks();

                renderTasks(filter);
            });



            taskList.appendChild(li);
        });
    };



    // ADD TASK
    const addTask = (event) => {

        event.preventDefault();

        const taskText = taskInput.value.trim();

        if (!taskText) {
            return;
        }

        const newTask = {
            text: taskText,
            tag: tagInput.value, // Kazadi Addition (Tag Selection)
            completed: false
        };

        tasks.push(newTask);

        saveTasks();

        renderTasks();

        taskInput.value = "";
    };



    // ADD BUTTON
    addTaskBtn.addEventListener("click", addTask);



    // ENTER KEY
    taskInput.addEventListener("keypress", (e) => {

        if (e.key === "Enter") {
            addTask(e);
        }
    });



    // FILTER BUTTONS
    const filterButtons = document.querySelectorAll(".filter-btn");

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            document
                .querySelector(".filter-btn.active")
                .classList.remove("active");

            button.classList.add("active");

            const filter = button.textContent.toLowerCase();

            renderTasks(filter);
        });
    });



    // INITIAL RENDER
    renderTasks();

});

