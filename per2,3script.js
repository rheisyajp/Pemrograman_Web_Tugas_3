
// ======================
// DARK MODE
// ======================

const themeBtn = document.getElementById("theme-toggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
    themeBtn.textContent = "☀️";
}

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeBtn.textContent = "☀️";
    } else {
        localStorage.setItem("theme", "light");
        themeBtn.textContent = "🌙";
    }

});


// ======================
// TODO LIST
// ======================

const todoInput = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const todoList = document.getElementById("todo-list");
const clearBtn = document.getElementById("clear-btn");

const totalTask = document.getElementById("total-task");
const completedTask = document.getElementById("completed-task");

const filterButtons = document.querySelectorAll(".filter-btn");

let currentFilter = "all";

let todos =
    JSON.parse(localStorage.getItem("todos")) || [];


// ======================
// SAVE
// ======================

function saveTodos() {
    localStorage.setItem(
        "todos",
        JSON.stringify(todos)
    );
}


// ======================
// COUNTER
// ======================

function updateStats() {

    totalTask.textContent =
        `Total: ${todos.length}`;

    completedTask.textContent =
        `Selesai: ${
            todos.filter(todo => todo.completed).length
        }`;

}


// ======================
// RENDER
// ======================

function renderTodos() {

    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {

        filteredTodos =
            todos.filter(todo => !todo.completed);

    } else if (
        currentFilter === "completed"
    ) {

        filteredTodos =
            todos.filter(todo => todo.completed);

    }

    filteredTodos.forEach(todo => {

        const li =
            document.createElement("li");

        li.className =
            `todo-item ${
                todo.completed ? "completed" : ""
            }`;

        li.innerHTML = `
            <div class="todo-header">

                <span class="todo-text">
                    ${todo.text}
                </span>

            </div>

            <div class="todo-date">
                ${todo.date}
            </div>

            <div class="todo-actions">

                <button class="edit-btn">
                    ✏️ Edit
                </button>

                <button class="delete-btn">
                    🗑️ Hapus
                </button>

            </div>
        `;

        const text =
            li.querySelector(".todo-text");

        text.addEventListener("click", () => {

            todo.completed =
                !todo.completed;

            saveTodos();
            renderTodos();

        });

        const editBtn =
            li.querySelector(".edit-btn");

        editBtn.addEventListener("click", () => {

            const newText =
                prompt(
                    "Edit tugas:",
                    todo.text
                );

            if (
                newText &&
                newText.trim() !== ""
            ) {

                todo.text =
                    newText.trim();

                saveTodos();
                renderTodos();

            }

        });

        const deleteBtn =
            li.querySelector(".delete-btn");

        deleteBtn.addEventListener("click", () => {

            if (
                confirm(
                    "Yakin ingin menghapus tugas?"
                )
            ) {

                todos =
                    todos.filter(
                        item =>
                            item.id !== todo.id
                    );

                saveTodos();
                renderTodos();

            }

        });

        todoList.appendChild(li);

    });

    updateStats();

}


// ======================
// TAMBAH TUGAS
// ======================

function addTodo() {

    const value =
        todoInput.value.trim();

    if (value === "") {

        alert(
            "Masukkan tugas terlebih dahulu!"
        );

        return;

    }

    const now =
        new Date();

    const date =
        now.toLocaleDateString(
            "id-ID"
        ) +
        " " +
        now.toLocaleTimeString(
            "id-ID"
        );

    todos.push({

        id: Date.now(),

        text: value,

        completed: false,

        date: date

    });

    saveTodos();

    renderTodos();

    todoInput.value = "";

}


// ======================
// EVENT
// ======================

addBtn.addEventListener(
    "click",
    addTodo
);

todoInput.addEventListener(
    "keypress",
    e => {

        if (e.key === "Enter") {

            addTodo();

        }

    }
);


// ======================
// FILTER
// ======================

filterButtons.forEach(button => {

    button.addEventListener(
        "click",
        () => {

            filterButtons.forEach(btn =>
                btn.classList.remove(
                    "active"
                )
            );

            button.classList.add(
                "active"
            );

            currentFilter =
                button.dataset.filter;

            renderTodos();

        }
    );

});


// ======================
// HAPUS SEMUA
// ======================

clearBtn.addEventListener(
    "click",
    () => {

        if (
            confirm(
                "Hapus semua tugas?"
            )
        ) {

            todos = [];

            saveTodos();

            renderTodos();

        }

    }
);


// ======================
// SCROLL TOP
// ======================

const scrollBtn =
    document.getElementById(
        "scrollTopBtn"
    );

window.addEventListener(
    "scroll",
    () => {

        if (
            window.scrollY > 300
        ) {

            scrollBtn.style.display =
                "block";

        } else {

            scrollBtn.style.display =
                "none";

        }

    }
);

scrollBtn.addEventListener(
    "click",
    () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    }
);


// ======================
// START
// ======================

renderTodos();