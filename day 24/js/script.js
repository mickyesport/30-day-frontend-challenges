const body = document.querySelector("body")
body.style.backgroundColor=("lightblue")
const heading = document.querySelector("h1");
heading.textContent=("Welcome, Its day 24");
heading.style.color=("blue");
const paragraph = document.querySelector("p");
paragraph.textContent=("Heloo");
paragraph.classList.add("button")
const image = document.querySelector("img"); 
image.src=("images/icon.jpg");
image.alt=("icon image")
const list = document.querySelector("ul");
const item = document.createElement("li");
item.textContent=("Learning Java");
list.append(item)
const item2 = document.createElement("li");
item2.textContent=("Learning Css");
list.append(item2)