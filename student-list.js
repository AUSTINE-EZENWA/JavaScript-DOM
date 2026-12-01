const studentName = document.getElementById("studentName");
const addButton = document.getElementById("addButton");
const studentList = document.getElementById("studentList");

addButton.addEventListener("click",function(){
    const name = studentName.value.trim();
    if(name === ""){
        alert("Enter Student Name")
        return;
    }
//creatig new list item.
const listItem = document.createElement("li");

//Add student name to the list
listItem.textContent = name;

//Create a remove button
const removeButton = document.createElement("button");
removeButton.textContent = "Remove"

//Remove Student when remove button is clicked
removeButton.addEventListener("click", function(){
    listItem.remove();
});

//Add remove button to the list
listItem.appendChild(removeButton);

//Add list item to the student list

studentList.appendChild(listItem);

//Clear input field
studentName.value = "";
});

const tName = document.getElementById("tName");
const nameButton = document.getElementById("nameButton");
const nameList = document.getElementById("nameList");

nameButton.addEventListener("click", function(){
    const myName = tName.value.trim();
if(myName === ""){
    alert("Please Type your name and click Add Name button")
    return;
}
//create a name list
const listName = document.createElement("li");

//Display names to the list
listName.textContent = myName;

//creat Delete button
const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";

//add event listener to the button
deleteButton.addEventListener("click", function(){
    listName.remove();
});

//adding names to List
nameList.appendChild(listName);

//add delete button to to the page
listName.appendChild(deleteButton);

// clear all fields
tName.value ==="";
});