//function
A function is a reusable block of code designed to perform a specific task.

function addNumbers() {
  let a = 10;
  let b = 20;


  console.log(a + b)
}

addNumbers();

the output will be 30


function with parameters 
the parameters allows the passing of informations into a functio. its more like a variable that do not 
have a valve when you are defining your function. the paeameters must be inside a parenthesis.

function  greet(name) {
  console.log("Hello " + name);
}

great(Rose);

the output will be Hello Rose.




function with return
the return is a keyword used to terminate or end a program.Hello


function multiply(a, b){
  return a * b;
}
 let result = multiply(5,4)

 console.log(result)

the output will be 20.


types in javascript
this are the different kinds of valves javascript works with.


let name = "Rose";
let age = 10;
let isStudent = true;

console.log(typeof name);
console.log(typeof age)
console.log(typeof isStudent)


the output will be
String - which means the name is  a Text
number - which means the age is a number
Boolean - which means its a true or false statement.



//loops

A loop is used to repeat a particular block of code multiple
 times without writing the same code again and again. its more like a counter which is used to count nubers,
an iterator which is used to count items and an task repeater. 



 A for loop repeats code a specified number of times.
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
 output will be 
1
2
3
4
5



A while loop continues running as long as its condition is true
let i = 1;

while (i <= 5) {
    console.log(i);
    i++;
}

output will be
1
2
3
4
5


//tenary
A ternary operator is a simple equation that is like a decision maker. 
A ternary operator is a shorter way of writing an if-else statement.
It checks a condition and returns one of two possible results


let age = 20;

let result = age >= 18 ? "You are an adult" : "You are a minor";

console.log(result);

output will be
You are an adult


//types of operators

Arithmetic operators
These are used for mathematical calculations.


let a = 10;
let b = 5;

console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);

Comparison operators
These compare two values and return either true or false.


let a = 10;
let b = 20;

console.log(a > b);
console.log(a < b);
console.log(a === 10);


output will be
false
true
true

These are used to combine conditions.

let age = 22;
let hasID = true;

console.log(age >= 18 && hasID);


output will be
true


//methods
A method is a function that belongs to an object or is a function inside an object. 

A string is simply text written inside quotation marks

let name = "Rose Onyoda";


An array is used to store multiple values in one variable.

let fruits = ["Apple", "Mango", "Orange"];

An object stores information in key-value pairs.

let first = {name: "Rose"};
let second = {age: 21};

let combined = Object.assign(first, second);

console.log(combined);

output will be
{name: "Rose", age: 21}


Number methods help us work with numerical values.

let price = 2500.5678;

