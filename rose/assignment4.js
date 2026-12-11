//if statement is used when you want a program to perform an action only when a condition is true.
let age = 20;
if (age >= 18){
  console.log ("you can vote");
} 

//if else statement is used when you have two possible decisions. 
// it tells that if a confiotion is true, do one thing, else do something different.
let money = 5000;
let shoePrice = 4500;
if (money >= shoePrice){
  console.log("yoou can buy the shoes");
} else{
  console.log("you dont't have enough money");
}

//if else if else statement: is used when you have two or more than two conditions to check.
let score =75;
if (score >=70){
  console.log("Grade A");
} else if (score >=60) {
  console.log("Grade B");
} else if (score >=50){
  console.log("Grade C");
} else if (score >=45){
  console.log("Grade D");
} else {
  console.log("Grade F");
}

//switch staement: is another way of making decisions. it is useful when you want to compare one valve against several possible options.
let day = 3;
switch (day){
  case 1:
    console.log("monday");
    break;

    case 2:
      console.log("tuesday");
      break;

      case 3:
      console.log("wednesday");
      break;

      case 4: 
      console.log("thursday");
      break;

      default: 
      console.log("invalid day");
}
// from the example above, switch starts the decision-making processing. the case represents a possible valve. the break stops the program from checking the remaining cases. default runs when none of the cases matches.


//assignment 2 design a program that returns the average of an array of numbers.
//before solving the assignments, lets understands what an array is. an array is a collection of multiple valves stored insode one variables. e.g let numbers = [34, 7, 23, 465, 23]; this array contains five numbers.


let numbers = [34, 7, 23, 465, 23];
//by understanding the assignment, average means adding all the numbers together and diving the answer by the total number of valves.
let sum = 0;
for (let i = 0; i < numbers.length; i++){
  sum +=numbers[i];
}
let average = sum / numbers.length;
console.log("average:", average);

// from the solving above, the let numbers stores the array. the let sum = 0 starts the sum at zero. the for loop goes through every number in the array. numbers [i] picks each number one after another. sum += numbers[i] add each number to the sum. numbers.length counts the number of elements. sum/number.length calculates the average

//assignment2 design a program that retuns the sum of all valves in an array of numbers.
function getSum(values) {
  let totalSum = 0;

  for (let i = 0; i < values.length; i++) {
    totalSum += values[i];
  }

  return totalSum;
}

const dataList = ([34, 7, 23, 465, 23]);
const sumResult = getSum(dataList);

console.log("The sum is:", sumResult); // Output: The sum is: 552

//function getSum(values) creates a reusable named getSum that accepts any list of numbers (values).  let totalSum = 0; creates a counter starting at 0 to keep track of the running total.                 for (let i = 0; i < values.length; i++) starts a loop that visits every number in the list one by one, from the first item (0) to the last (value.ength).                                                       totalSum += values[i]; takes the current number (values[i]) and adds it onto totalSum.                  return totalSum; finishes the function and sends back the final calculated sum (552).                    const sumResult = getSum(dataList); runs the function using dataList and saves the returned answer into sumResult.                                                                                           • console.log("The sum is:", sumResult); prints the final answer on your screen.

