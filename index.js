let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userInput");
let msgEl = document.getElementById("msg");

//------------Function to update Local storage in Browser ------------
function getDataFromLocalStorage() {

    let data = localStorage.getItem("myList");
     
    if(data === null){
        return [];
    }
    else{
        return JSON.parse(data); 
    }
}
let todoList = getDataFromLocalStorage();

//----------------Function for strick through -------------------------
function onChangeStatus(checkboxId, titleId) {
    let taskTittle = document.getElementById(titleId);
    let boxCheck = document.getElementById(checkboxId);

    let todoId = titleId.slice(5);

    if (boxCheck.checked) {
        taskTittle.style.textDecoration = "line-through";
    }
    else {
        taskTittle.style.textDecoration = "none";
    }

    let index = todoList.findIndex(each => each.id == todoId);
    
    if(todoList[index].isChecked){
        todoList[index].isChecked = false;
    }
    else{
        todoList[index].isChecked = true;
    }
}

//----------------Function for delete todo task -----------------------
function onDelete(listIteamId) {

    let listIteamEl = document.getElementById(listIteamId);
    rootEl.removeChild(listIteamEl);

    let todoId = listIteamId.slice(4);
    let index = todoList.findIndex(each => each.id == todoId); // Find index in array

    todoList.splice(index, 1);  // Remove from array
    localStorage.setItem("myList", JSON.stringify(todoList)); // Update local storage
}


//----------------UI creation in root div (empty container) ----------
function createAndAppendtodo(todo) {

    let checkboxId = "checkbox" + todo.id;
    let titleId = "title" + todo.id;
    let listIteamId = "todo" + todo.id;

    //----------------create list iteams -------------------------------
    let listIteam = document.createElement("li");
    listIteam.classList.add("list-container");
    listIteam.id = listIteamId;
    rootEl.appendChild(listIteam);

    //----------------create checkbox -----------------------------------
    let checkboxEl = document.createElement("input");
    checkboxEl.type = "checkbox";
    checkboxEl.id = checkboxId;
    if(todo.isChecked){
        checkboxEl.checked = true;
    }
    checkboxEl.onclick = function () {
        onChangeStatus(checkboxId, titleId);
    }
    listIteam.appendChild(checkboxEl);

    //----------------create lables inside list iteams ------------------
    let labelEl = document.createElement("label");
    labelEl.classList.add("label-container");
    labelEl.htmlFor = checkboxId;
    listIteam.appendChild(labelEl);

    //----------------create title for list iteams -----------------------
    let titleEl = document.createElement("h4");
    titleEl.textContent = todo.title;
    titleEl.id = titleId;
    if (todo.isChecked){
        titleEl.style.textDecoration = "line-through";
    }
    labelEl.appendChild(titleEl);

    //----------------create delete button ------------------------------
    let dltBtn = document.createElement("button");
    dltBtn.classList.add("delete-button");
    dltBtn.onclick = function () {
        onDelete(listIteamId);
    }
    labelEl.appendChild(dltBtn);

    //----------------Add delete icon from Font Awesome -----------------
    let iconEl = document.createElement("i");
    iconEl.classList.add("fa-solid", "fa-trash");
    dltBtn.appendChild(iconEl);
}

//----------------Read object of Array ---------------------------------
for (each of todoList) {
    createAndAppendtodo(each);
}

//----------------Add button Function --------------------------------------
function onAddTodo() {
    let userValue = userInEl.value;

    if (userValue === "") {
        msgEl.textContent = "Please provide valid input!!!";
        msgEl.style.color = "red";
    }
    else {
        let newTodo = {
            id: Date.now(),
            title: userValue,
            isChecked : false
        }

        createAndAppendtodo(newTodo);
        todoList.push(newTodo);
        msgEl.textContent = "";
    }

    userInEl.value = "";
}

//----------------Function for save todo task -------------------------
function onSave(){
    let stringTodo = JSON.stringify(todoList);

    localStorage.setItem("myList", stringTodo);
}