// Q1: Age check
var age = prompt("Enter age:");
if (age < 13) {
    alert("Child");
} else if (age >= 13 && age <= 19) {
    alert("Teenager");
} else {
    alert("Adult");
}
// Simple age condition

// Q2: Divisible by 2 and 3
var num = prompt("Enter number:");
if (num % 2 === 0 && num % 3 === 0) {
    alert("Divisible by both");
} else {
    alert("Not divisible by both");
}
// Check with %

//Q3: Password check
var pass = prompt("Enter password:");
if (pass === "saylani123") {
    alert("Access Granted");
} else {
    alert("Access Denied");
}
// Simple password match

// Q4: Larger number
var a = prompt("First number:");
var b = prompt("Second number:");
if (a > b) {
    alert("Larger: " + a);
} else {
    alert("Larger: " + b);
}
// Compare 2 numbers

// Q5: Colors array
var colors = ["Red", "Green", "Blue", "Yellow", "Black"];
alert("First: " + colors[0] + " Last: " + colors[colors.length - 1]);
// Show first and last

// Q6: Fruits array
var fruits = ["Apple", "Banana", "Cherry"];
fruits.push("Mango");
console.log(fruits);
// Add fruit and show

// Q7: Remove first city
var cities = ["Karachi", "Lahore", "Islamabad"];
cities.shift();
console.log(cities);
// Remove first element

// Q8: Remove middle number
var numbers = [10, 20, 30, 40, 50];
numbers.splice(2, 1);
console.log(numbers);
// Remove 30

// Q9: Slice array
var arr = [100, 200, 300, 400, 500];
var newArr = arr.slice(1, 4);
console.log(newArr);
// Take part of array

// Q10: Total and average marks
var marks = [];
marks[0] = Number(prompt("Enter mark 1:"));
marks[1] = Number(prompt("Enter mark 2:"));
marks[2] = Number(prompt("Enter mark 3:"));
var total = marks[0] + marks[1] + marks[2];
var avg = total / 3;
alert("Total: " + total + " Avg: " + avg);
// Calculate total and avg

// Q11: Month check
var month = prompt("Enter month (1-12):");
if (month >= 3 && month <= 5) {
    alert("Spring");
} else if (month >= 6 && month <= 8) {
    alert("Summer");
} else if (month >= 9 && month <= 11) {
    alert("Autumn");
} else {
    alert("Winter");
}
// Season by month

// Q12: Even numbers 2 to 20
for (var i = 2; i <= 20; i += 2) {
    console.log(i);
}
// Loop even numbers

// Q13: Show array items
var names = ["Ali", "Sara", "Ahmed", "Ayesha"];
for (var i = 0; i < names.length; i++) {
    console.log(names[i]);
}
// Print array

// Q14: Multiplication table
var n = prompt("Enter number:");
for (var i = 1; i <= 10; i++) {
    console.log(n + " x " + i + " = " + (n * i));
}
// Show table

// Q15: Sum of array
var nums = [2, 4, 6, 8, 10];
var sum = 0;
for (var i = 0; i < nums.length; i++) {
    sum = sum + nums[i];
}
console.log("Sum: " + sum);
// Loop sum

// Q16: Name check
var user = prompt("Enter name:");
if (user === "Alice" || user === "Bob") {
    alert("Welcome!");
} else {
    alert("You are not authorized.");
}
// Simple name check

// Q17: Nested conditions
var n2 = prompt("Enter number:");
if (n2 > 0) {
    if (n2 % 2 === 0) {
        alert("Positive Even");
    } else {
        alert("Positive Odd");
    }
} else {
    alert("Negative number");
}
// Nested if

// Q18: Splice insert Mango
var fruits2 = ["Apple", "Banana", "Cherry", "Date", "Elderberry"];
fruits2.splice(2, 0, "Mango");
console.log(fruits2);
// Insert at index 2
