const input = document.querySelector("#input");
const list = document.querySelector("#list");

let allTodo = [];

function renderTodo() {
    list.innerHTML = "";
    for (let i = 0; i < allTodo.length; i++) {
        list.innerHTML += `<li>${allTodo[i]}
           <button onclick="deleteTodo(${i})"> Delete</button>
            <button onclick="editTodo(${i})"> Edit</button>
        </li>` ;
    }
}



function addTodos() {
    if(input.value === ""){
        alert("Please Try some new");
    }
    else{
        
        allTodo.push(input.value);
        renderTodo();
    }
}

function deleteTodo(index) {
    console.log("The Delete todos index", index);
    allTodo.splice(index, 1);
    console.log(allTodo);
    renderTodo();
}

function editTodo(index){
    console.log("The Index hase been Updated: ", index);
    let edit = prompt("what is your Updated Todo: " ,allTodo[index]);
    // if(edit === null || edit.trim() === ""){
    //     return;
    // }
    allTodo.splice(index,1,edit);
    renderTodo();
}