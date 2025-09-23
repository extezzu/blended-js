//1
let number = Number(prompt("enter number"));
if (number === 10) {
    alert ("Correct");
} else {
    alert ("not correct");
}


//2
let min = Math.floor(Math.random() * 60);

if (min <= 14) {
    alert(`${min} входить в першу чверть`);
} else if (min >= 15 && min <= 29) {
    alert(`${min} входить в другу чверть`);
} else if (min >= 30 && min <= 44) {
    alert(`${min} входить в третю чверть`);
} else {
    alert(`${min} входить в четверту чверть`);
}

//3
let num = prompt("Введіть число від 1 до 4");
let result;

switch (num) {
    case "1":
    result = "Зима";
    break;
    case "2":
    result = "Весна";
    break;
    case "3":
    result = "Літо";
    break;
    case "4":
    result = "Осінь";
    break;
    default:
    result = "Вибачте, але ви маєте ввести значення від 1 до 4 включно";
}
console.log(result);

//4
let minutes = Number(prompt("хвилини")); 
let hours = Math.floor(minutes / 60); 
const time = minutes % 60;

console.log(`${String(hours).padStart(2, "0")}:${String(time).padStart(2, "0")}`);

//5
let login = prompt("Login");

if (login === "Admin") { 
    let password = prompt("Password?");
    if (password === "Im main") {
    alert("Hello!");
    } else {
    alert("Wrong password");
    }
    } else if (login === null || login === "") {
    alert("Cancel");
    } else { 
    alert("I dont know you");
}

//6
let i = 0;

while (i <= 20) {
    console.log(i)
    i++
}
//7
function getNumbers(min, max) {
    let sum = 0; 
    for (let i = max; i >= min; i--) { 
    console.log(i); 
    if (i % 2 === 0) { 
    sum += i;
    } 
} 
    return sum;
}

//8
function min(a, b) {
    if (typeof a === "number" && typeof b === "number") {
    if (a < b) {
    return a;
    } else {
    return b;
    }
} else {
    return "Not a number!";
}
}

//9
function isAdult(age) { 
if (Number(age) >= 18) { 
    return true; 
    } else {
    return confirm("You are under 18. Access denied");
    }
}

//10
function fizzBuzz(num) {
    for (let i = 1; i <= num; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
    console.log("fizzbuzz");
    } else if (i % 3 === 0) {
    console.log("fizz");
    } else if (i % 5 === 0) {
    console.log("buzz");
    } else {
    console.log(i);
    }
}
}
