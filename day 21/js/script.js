console.log("My name is micheal franklin");
let score = 15;
    score +=5;
    score ++;
    console.log(score);
console.log(4 === 4)
let isMicheal = true;
let isChisom = false;
console.log(isMicheal === !true || isChisom===true);
let grade = prompt("What is your score?");

if (grade === null){
    console.log("You cancelled");
} else if (grade.trim()===""){
    console.log("No Grade entered")
} else if(isNaN(Number(grade))){
    console.log("Invalin Grade");
}
else {
let score = Number(grade);    

    if (score >= 80){
        console.log("Grade A");
    } else if (score >= 70){
        console.log("Grade B");
    } else if (score >= 60){
        console.log("Grade C");
    } else if (score >= 50){
        console.log("Grade D");
    }  else{
        console.log("Grade F");
    }
}
let age = prompt("How old are you?");
    if (age === null){
        console.log("You cancelled");
    }
    else if (age.trim() === ""){
        console.log("No age entered");
    }
    else if (isNaN(Number(age))){
        console.log("Invalid Text");
    }
    else{
let year = Number(age);
        if (year>=18){
            console.log("You meet the requirements");
        } else {
            console.log("You do not meet thr requirements");
        }
    }
    