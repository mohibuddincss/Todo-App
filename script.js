// const input = document.querySelector("#input");
// const ol = document.querySelector("#list");

// let allTodos = [];
// function renderTodo(){
//  ol.innerHTML = "";
//  for(let i=0; i<allTodos.length; i++){
//   ol.innerHTML += ` <li>${allTodos[i]} 
//   <button onclick="deleteTodo(${i})">Delete</button>
//   <button onclick="editTodo(${i})">Edit</button>
//   </li>`;
//   }
// }
// function addTodo(){
//  allTodos.push(input.value);
//  renderTodo()
// }
// function deleteTodo(index){
//  console.log("Todo Delelted Index is : " ,index);
//  allTodos.splice(index,1);
//  console.log(allTodos);
//  renderTodo();
// }

// // function editTodo(index){
// //  console.log('Todo edit' , index);
// //  document.querySelector('#list')= renderTodo('#input');
// // }


// function editTodo(index)
// {
//     console.log("todo edited",index);
//     let edit = prompt("Enter new Todo",allTodos[index]);
//     if(edit === null  || edit.trim() === "")
//     {
//         return ;
//     }
//     allTodos.splice(index,1,edit);
//     renderTodo();
// }




