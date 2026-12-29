console.log("Welcome to day 23");
function hello(name) {
    console.log("Welcome home " + name);
}
hello("Neymar");
hello("Micheal");

function multiply(a, c) {
    console.log(a*c);
}
multiply(5, 4);

function subtract(a, b) {
    return a-b;
}
let answer = subtract(50, 15);
console.log(answer);

function calculateDiscount(price, percent) {
    let discount = (price * percent)/100 ;
    return price-discount;
}
let finalPrice = calculateDiscount(5000, 20);
console.log(finalPrice);

function calculateTax(price, taxRate) {
    let tax = (price * taxRate)/100 ;
    return price+tax;
}
let finaltax = calculateTax(10000, 10);
console.log(finaltax);

function calculateTotal(price, quantity) {
    let total = (price*quantity);
    return total;
}
let tot=calculateTotal(2500, 4);
console.log(tot);

const square = (number) =>{
    return number*number;
}
let x =square(6);
console.log(x);

const add = (a, b) => a+b;
let y = (add(3, 4));
console.log(y);

function calculatePrice(price, quantity = 1) {
    return price * quantity
}
console.log(calculatePrice(5000));
console.log(calculatePrice(5000, 3));

let bonusRate = 15;
function calculateSalary(salary) {
    let bonus = (salary*bonusRate)/100;
    let finalSalary = (salary + bonus);
    return finalSalary
}
let tota = calculateSalary(20000);
console.log(tota);

let question = Number(prompt("What is Your age"));

function isAdult(age) {
    if (age >= 18) {
        return true;
    } else {
        return false;
    }
}
let result = isAdult(18);
if (result) {
    console.log("You can vote", isAdult(18));
} else {
    console.log("You do not meet the age requirements", isAdult(18));
}
