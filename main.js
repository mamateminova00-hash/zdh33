// <li class="task">
//   <input type="checkbox" />
//   <span>name</span>
//   <button>x</button>
// </li>;

const createInputElement = document.querySelector("#todo-input");
const createButtonElement = document.querySelector("#todo-form button");
const todoListElement = document.querySelector("#todo-list");

createButtonElement.addEventListener('click', (event) => {
    event.preventDefault();

    const taskElement = document.createElement("li");
    todoListElement.append(taskElement)
    taskElement.classList.add("task" ,"class")
    taskElement.addEventListener('click', () => {
        taskElement.classList.toggle("completed")
    })
       
    
    // taskElement.setAttribute("class" ,"task");

    const checkboxElement = document.createElement("input");
    taskElement.append(checkboxElement)
    checkboxElement.setAttribute("type","checkbox");

    checkboxElement.addEventListener('change', () => {
        if (checkboxElement.checked) {
            taskElement.classList.add("completed")
            alert(`Задача "${nameElement.innerText}" успешно выполнена`)
        } else {
            taskElement.classList.remove("completed")
        }
    })


    const nameElement = document.createElement("span")
    taskElement.append(nameElement)
    nameElement.innerText = createInputElement.value;
    createInputElement.value

    const deleteElement = document.createElement("button")
    taskElement.append(deleteElement)
    deleteElement.innerText = "x";

    deleteElement.addEventListener('click', () => {
        taskElement.remove();
    })

    
})