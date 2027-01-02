let count = 0;
const paragraph = document.querySelector("#display");
const add = document.querySelector("#addButton");
const subtract = document.querySelector("#subtractButton");
const reset = document.querySelector("#resetButton");
function addOne() {
    count = count + 1;
    paragraph.textContent = count;
}
function subtractOne() {
    count = count - 1;
    paragraph.textContent = count;
}
function resetOne() {
    count = 0;
    paragraph.textContent = count;
}
add.addEventListener("click", addOne)
subtract.addEventListener("click", subtractOne)
reset.addEventListener("click", resetOne)

const input = document.querySelector("#name")
const paragraphInput = document.querySelector("#greeting")
input.addEventListener("input", showGreeting)
function showGreeting() {
    paragraphInput.textContent = (`Hello, ${input.value}!`);
}
const form = document.querySelector("#signUpForm");
const email = document.querySelector("#email")
const message = document.querySelector("#message")
form.addEventListener("submit", handleSubmit)
function handleSubmit(event) {
    event.preventDefault();

    if (input.value.trim() === "") {
        message.textContent="Please enter a valid name";
        message.classList.add("error");
        message.classList.remove("success");
    } else if (!(email.value.includes("@"))){
        message.textContent="Please enter a valid email";
        message.classList.add("error");
        message.classList.remove("success");
    } else {
        message.textContent="Sign-up Successfully";
        form.reset()
        message.classList.add("success");
        message.classList.remove("error");
    }
}
