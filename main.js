// const prompt = require("prompt-sync")();

// let score = Number(prompt("Please input the mark (%): "));

// if (score < 0 || score >100) {
//     console.log("Invalid Score");
// }
// else if (score >= 90 ) {
//     console.log("Grade A");
// }

// else if (score >= 80 ) {
//     console.log("Grade B");
// }

// else if (score >= 70 ) {
//     console.log("Grade C");
// }

// else if (score >= 60 ) {
//     console.log("Grade D");
// }
// else {
//      console.log("Fails");
// }

// =================================Quize 5=====================================================
// const prompt = require("prompt-sync")();

// const num1 = Number(prompt("Please input the first number (%): "));
// const num2 = Number(prompt("Please input Second number (%): "));
// const num3 = Number(prompt("Please input third number (%): "));

// let largest;

// if (num1 >= num2 && num1 >= num3) {
//   largest = num1;
// } else if (num2 >= num1 && num2 >= num3) {
//   largest = num2;
// } else if (num3 >= num2 && num3 >= num1) {
//   largest = num3;
// }

// console.log("The largest number is " + largest);

// ===============================Quize7==================================
// const prompt = require("prompt-sync")();
// const username = prompt("Enter your username : ");
// const password = prompt("Enter your password: ");

// if (username === "admin" && password === "123456") {
//   console.log("successfull login!");
// } else if (username != "admin") {
//   console.log("Login name is incorrect, try again");
// } else if (password != "123456") {
//   console.log("password is incorrect, try again");
// } else {
//   console.log("Your password is incorrect, please try again!");
// }

// ======================================Leap year==========================================

// const prompt = require("prompt-sync")();
// const year = Number(prompt("Enter leap year: "));

// if( year % 4 === 0 && year % 100 != 0 || year % 400 === 0) {
//     console.log("It is a leap year");
// } else {
//       console.log("It is not leap year");
// }

// =========================Free ticket movie========================

// const prompt = require("prompt-sync")();
// const age = Number(prompt("Enter your age : "));

// if (age <= 5) {
//   console.log("Free Ticket for the movie");
// } else if (age <= 12) {
//   console.log("Your ticket is 5$");
// } else if (age <=59) {
//     console.log("Your ticket is 10$");
// } else {
//     console.log("Your ticket is $7");
// }

// =========================salary bonus base on percentage========================

// const prompt = require("prompt-sync")();

// const salary = Number(prompt("Enter your annual salary ($): "));
// const years = Number(prompt("Enter your years of service: "));
// let bonusPercent = 0;
// if (salary >= 1000 && years >= 5) {
//   bonusPercent = 20;
// } else if (salary >= 1000 && years < 5) {
//   bonusPercent = 10;
// } else if (salary < 1000 && years >= 5) {
//   bonusPercent = 5;
// } else {
//   console.log("Sorry, you do not qualify for a bonus.");
// }

// if (bonusPercent > 0) {
//   const bonusAmount = salary * (bonusPercent / 100);
//   const totalAmount = salary + bonusAmount;

//   console.log("====================================");
//   console.log("Annual Amount Salary: " + salary);
//   console.log("Year of service : " + years);
//   console.log("Bonus Percentage: " + bonusPercent+"%");
//   console.log("Amount Bonus : " + bonusAmount);
//   console.log("Total salary : " + totalAmount);
//   console.log("====================================");
// }

// =====================swtich case=====================

// const prompt = require("prompt-sync")();
// const id = prompt("Enter student ID : ");
// const name = prompt("Enter Student name : ");
// const score = Number(prompt("Enter student score : "));

// let grade = "";

// switch (true) {
//   case score >= 90 && score <= 100:
//     grade = "A";
//     break;

//   case score >= 80 && score <= 90:
//     grade = "B";
//     break;

//   case score >= 70 && score <= 80:
//     grade = "C";
//     break;

//   case score >= 60 && score <= 70:
//     grade = "D";
//     break;

//   case score >= 50 && score <= 60:
//     grade = "E";
//     break;

//   case score < 50:
//     grade = "F";
//     break;

//   default:
//     grade: "Invalid score";
// }

// console.log("===============================================");
// console.log("ID :" + id);
// console.log("Name :" + name);
// console.log("Score : " + score);
// console.log("Grade : " + grade);

// console.log("===============================================");

// let a= (5,1, 2, 3, 4);
// console.log(a);

// let obj = { name: "SOKHA", id: 1107};
// delete obj.id;
// console.log(obj);

// ForLoop

// for (i = 1; i < 5; i++) {
//   console.log("number : ", i);
// }

// const errr = false;
// console.log(!errr)

// if(!errr) {
//     console.log("Do the main task when no error");
// } else{
//     console.log("do the main task when error has meet")
// }

// let age = 17;
// let status = age >= 18 ? "មនុស្សពេញវ័យ" : "អនីតិជន";
// console.log(status); // មនុស្សពេញវ័

// const my_money = [0, 10, 1.2, 1.3, 3.2, 5.1, 22.3, 35, 22];
// my_money.push(32);

// console.log(my_money.toString()); //String details Index, how many index in array
// console.log(my_money.length); //count array index array
// console.log("My 6th is : ", my_money[6]);
// console.log("-------------------------------------------------------");
// my_money.pop();
// console.log(my_money.toString()); //String details Index, how many index in array
// console.log(my_money.length); //count array index array
// console.log("My 6th is : ", my_money[6]);
// console.log("-------------------------------------------------------");

// my_money.shift(); //user to remove font of the index in array
// console.log(my_money.toString()); //String details Index, how many index in array
// console.log(my_money.length); //count array index array

// console.log("-------------------------------------------------------");
// // const my_money = [0, 10, 1.2, 1.3, 3.2, 5.1, 22.3, 35, 22];
// // array index    = 0    1   2    3   4     5    6    7    8
// my_money.splice(0, 1);
// console.log(my_money.toString()); //String details Index, how many index in array
// console.log(my_money.length); //count array index array

// var fruits = ["Apple", "Banana", "Mango"];
// delete fruits[1];
// console.log(fruits);

// var fruits = ["Apple", "Banana", "Mango"];

// fruits = fruits.filter((item, index) => index !== 1);

// console.log(fruits);

// Source - https://stackoverflow.com/a/43065373
// Posted by Mihai Alexandru-Ionut, modified by community. See post 'Timeline' for change history
// Retrieved 2026-07-23, License - CC BY-SA 3.0

// var fruits = [1,4,3,4,5];
// fruits[1]=null;
// console.log(fruits);

let moto = ["click", "wave", "icon", "dream", "ADV"];

let indext_to_delete = 2;
const new_moto = moto.slice(0, indext_to_delete);
// slice does not change the original array.
// Return a new array
//slice mean 0-2 will be chose to display and other will be remove from array
const new_moto_2 = moto.slice(indext_to_delete + 1);
// console.log(new_moto)
// console.log(new_moto_2)

// sytaxt : concat mean combind two ore more array

moto = new_moto.concat(new_moto_2);
// console.log(moto)

// learning loop , forloop while loop each loop










let salary = [23, 25, 66, 90, 23, 34, 92, 10, 30, 20, 30, 40];
//  + for loop

// for(initialization; condition; increament)
let multiple = 1;
for (let i = 1; i < salary.length; i++) {
  //   sum = sum + salary[i];
  multiple *= salary[i];
  // mmean sum = 0 + salary[0] or 23
  // sum = 0 + 23
  //   console.log(`${i} : Hello`)
  console.log(`index : ${i} : salary = ${salary[i]}`);
}
console.log(`Count array : ${salary.length}`)
console.log(`Total : ${multiple}`);
