const heading = document.querySelector("h1");
heading.textContent = "Welcome to Aus-Tech";
heading.style.color = "blue";
heading.style.backgroundColor = "red";
heading.style.textAlign = "center";
heading.style.fontSize = "60px"


const paragraph = document.querySelector("p");
paragraph.textContent = "My name is Augustine";
paragraph.style.backgroundColor = "green";
paragraph.style.color = "white";
paragraph.style.textAlign = "center";
paragraph.style.fontSize = "40px"

//selecting element using a class. Use dot (.) and the class name all in parenthesis and quotes to select class element e.g. 

const newHeading = document.querySelector(".title");
newHeading.textContent = "These are the News Items"

//Selecting an Element using ID. We us ("#element"). e.g.
const objective = document.querySelector("#my-objective");
objective.textContent = "Learn and Understand Javascript and Use it to solve problems";
