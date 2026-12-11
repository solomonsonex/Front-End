 //Create a program that returns the initials from any given full name
 function getInitials(fullName){
  let names = fullName.split(" ");

  let initails = names.map(name => name[0].toUpperCase());

  return initails.join(" ");

 }

 console.log(getInitials("Godwin Rose"));
 console.log(getInitials("John David"));

 //create a an array of users [name, email status = true || false] if status is true print else do not print
 let users = [
  {
    name: "John",
    email: "godwinroseonyoda@gmial.com",
    status: true
  }, 
  {
    name: "Peace",
    email: "mary@gmail.com",
    status: false
  }
  ];
  users.forEach(user => {
    if (user.status === true){
      console.log(user.name,user.email);
    }
  });

  //count the number of both true and false users
 let students = [
  { name: "John", passed: true },
  { name: "Mary", passed: false },
  { name: "David", passed: true },
  { name: "Peter", passed: true }
];

let passedStudents = 0;
let failedStudents = 0;

students.forEach(student => {
  if (student.passed === true) {
    passedStudents++;
  } else {
    failedStudents++;
  }
});

console.log("Students who passed:", passedStudents); 
console.log("Students who failed:", failedStudents); 


//create a guessing game where a user can guess a number if system generares the number is a win else loose
const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let systemNumber = Math.floor(Math.random()* 10) + 1;
rl.question("Guess a number between 1 and 10:", function(userGuess) {
let guess = Number(userGuess);

if (guess === systemNumber) {
  console.log("Congratulations! You win!");
} else {
  console.log("sorry! You lose.");
  console.log("The correct number was:", systemNumber);
}
rl.close();
});




