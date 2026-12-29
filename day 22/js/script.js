console.log("Welcome");
let footballers = ["Neymar", "Messi", "Ronaldo"];
    console.log(footballers);
    footballers.push("Mbappe");
    console.log(footballers);
    let isRemoved = footballers.pop();
    console.log(isRemoved);
    console.log(footballers);
for (let i=1; i<=5; i++){
    console.log("I am Indestructable");
}
    console.log("Mission complete");
for (let i=0; i<=12; i++){
    console.log(`7x${i} = ${7*i}`);
}
    console.log("This is the 7 times table");
let hobbies = ["Football", "Coding", "Gaming", "Music"];
    console.log("My Hobbies");
    for (let favorite of hobbies){
        console.log(favorite);
    }
let count =5;
while (count>=1) {
    console.log(count);
    count--
}
console.log("Go!");

let numbers =[5, 10, 15, 20, 25];
let total =0;
    for ( let number of numbers){
        total+=number
    }
    console.log(total);