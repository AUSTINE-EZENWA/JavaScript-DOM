const heading = document.querySelector("#title");
heading.textContent = "Aus-Tech Computer Training Institute";
heading.style.backgroundColor = "orange";
heading.style.textAlign = "center"
heading.style.fontSize = "60px"

const paragraph = document.querySelector("#message");
paragraph.textContent = "I am Learning DOM Programming";
paragraph.style.fontSize = "40px";
paragraph.style.backgroundColor = "blue";
paragraph.style.color = "white";
paragraph.style.textAlign = "center";

const domheading = document.getElementById("domheading");
const mybutton = document.getElementById("mybutton")

domheading.style.backgroundColor = "green";
domheading.style.color = "white";
domheading.style.fontSize = "40px";
domheading.style.textAlign = "center";

mybutton.style.backgroundColor = "blue";
mybutton.style.color = "white";
mybutton.style.fontSize = "30px"
mybutton.style.marginLeft = "40%";
mybutton.style.borderRadius = "10px"
mybutton.style.hover = "cursor:pointer"

mybutton.addEventListener("click",function(){
    domheading.textContent = "You are Learning JavaScript DOM Programming";
});

const resetButton = document.getElementById("resetbutton");
resetButton.style.backgroundColor = "orange";
resetButton.style.color = "white"
resetButton.style.fontSize = "30px"
resetButton.style.borderRadius = "10px"

resetButton.addEventListener("click", function(){
    domheading.textContent = "Welcome to JavaScript DOM";

});

//input event exercise
const username = document.getElementById("username");
const output = document.getElementById("output");

username.addEventListener("input", function(){
    output.textContent = username.value;
})

const showMessage = document.getElementById("showMessage")
const show = document.getElementById("show")

showMessage.addEventListener("click", function(){
    show.textContent = "WECOME TO AUS-TECH ENTERPRISES"
    para1.textContent = "Web Design is an Interesting Field of Computer" 

})

const form = document.getElementById("registrationForm");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const age = document.getElementById("age");
const password1 = document.getElementById("password1");
const password2 = document.getElementById("password2");
const messageBox = document.getElementById("messageBox");


messageBox.style.fontSize = "20px";
messageBox.style.fontWeight = "bold";

form.addEventListener("submit", function(event){
    event.preventDefault();

    if(fullname.value.trim() === ""){
    messageBox.textContent = "Please Enter Your Full Name.";
    return;
}
if(email.value.trim() === ""){
    messageBox.textContent = "Please Enter Your Email.";
    return;
}

if(age.value ===""){
    messageBox.textContent = "Please Enter Your Age";
    return;
}

if(Number(age.value) < 16){
    messageBox.textContent = "Age must be 16 Years and above";
    return
}

if(!email.value.includes("@")){
    messageBox.textContent = "Please Enter a Valid Email Address";
    return;
}
if(password1.value.trim() === ""){
    messageBox.textContent = "Please Enter Your Password";
    return;
}
if(password2.value.trim() === ""){
    messageBox.textContent = "Please Confirm Your Password";
    return;
}
if(password1.value !== password2.value){
    messageBox.textContent = "Passwords do not match";
    return;
}
messageBox.textContent = "Registration Successful, Welcome to Aus-Tech";
messageBox.style.color = "green";
});

// adding element in HTML
const newParagrph = document.createElement("p");
newParagrph.textContent = "LEARNING IS VERY INTERESTING";
document.body.appendChild(newParagrph);
paragraph.prepend(newParagrph);

const para1 = document.createElement("p");
para1.textContent = "Web Design is an Interesting Field of Computer";
document.body.appendChild(para1);
domheading.appendChild(para1);

//removing HTML element 
para1.remove(para1);
output.remove(output);
newParagrph.remove();