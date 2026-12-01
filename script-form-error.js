const myForm = document.getElementById("myForm");
myForm.style.textAlign = "center";
myForm.style.backgroundColor = "blue";
myForm.style.color = "white";
myForm.style.width = "400px";
myForm.style.margin = "auto";
myForm.style.padding = "20px";
myForm.style.borderRadius = "10px";
myForm.style.fontSize = "20px";
myForm.style.border = "2px solid black";
myForm.style.boxShadow = "5px 5px 10px gray";
const entryForm = document.getElementById("entryForm");
entryForm.style.border = "3px solid gold";
entryForm.style.padding = "20px";
entryForm.style.width = "400px";
entryForm.style.margin = "auto";
entryForm.style.backgroundColor = "lightblue";
const fullName = document.getElementById("fullname");
const nameError = document.getElementById("nameError");
const age = document.getElementById("age");
const ageError = document.getElementById("ageError")
const email = document.getElementById("email");
const emailError = document.getElementById("emailError");
const formMessage = document.getElementById("formMessage");
const successMessage = document.getElementById("successMessage");



entryForm.addEventListener("submit", function(event){
    event.preventDefault();

    nameError.textContent = "";
    ageError.textContent = "";
    emailError.textContent = "";
    successMessage.textContent = "";

    if(fullName.value.trim() === ""){
        nameError.style.color = "red";
        nameError.textContent = "Please Enter Your Full Name";

        return;
    }
    if(age.value === ""){
        ageError.style.color = "red"
        ageError.textContent = "Please Enter Your Age";
        return;
    }
    if(Number(age.value < 18)){
        ageError.style.color = "red";
        ageError.textContent = "Age must be 18 years or above";
        return;
    }

    if(email.value.trim() === ""){
        emailError.style.color = "red";
        emailError.textContent = "Please Enter Your Email";
        return;

    }
    if(!email.value.includes("@")){
        emailError.style.color = "red";
        emailError.textContent = "Enter a valid Email"
    }
    successMessage.textContent = "Registration Successful"
    nameError.style.color = "green"
    nameError.textContent = "Successful";
    ageError.style.color = "green";
    ageError.textContent = "successful";
    emailError.style.color = "green";
    emailError.textContent = "successful";

    entryForm.reset();

});
