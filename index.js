let todos=[]
const addTask=document.getElementById("add-btn")
const input=document.getElementById("input")
const todoList=document.getElementById("list")

addTask.addEventListener("click",handleadd)

function handleadd(){
    const text=input.value.trim()
    if(text===""){
        return
    }
    const newtodo={
        id:Date.now(),
        text:text,
        completed:false
    }
    todos.push(newtodo)
    input.value=""

    renderTodos()
}

function renderTodos(){
    todoList.innerHTML = ""
    todos.forEach(todo => {
        const li=document.createElement("li")
        li.textContent=todo.text

        const completeBtn = document.createElement("button")
        completeBtn.textContent = todo.completed ? "✓" : "○"
        completeBtn.style.marginLeft = "auto" 
        completeBtn.addEventListener("click", () => {
            todo.completed = !todo.completed
            renderTodos()
        })
        
        if(todo.completed){
            li.style.textDecoration="line-through"
            li.style.opacity="0.5"
        }

        const deleteBtn = document.createElement("button")
        deleteBtn.textContent="x"
        deleteBtn.style.marginLeft = "2px" 
        deleteBtn.addEventListener("click", () => {
            todos = todos.filter(t => t.id !== todo.id)
            renderTodos()
        })

        li.appendChild(completeBtn)
        li.appendChild(deleteBtn)
        todoList.appendChild(li) 
    })
}

