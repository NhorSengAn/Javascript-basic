let salary = [22, 33, 45, 56, 23, 45, 54, 64, 21, 65, 78, 76, 34];
let salary2 = [23, 13, 4, 66, 43, 23];
let salary3 = [9, 9, 9, 9, 9, 9, 9, 9, 9, 9, 9];
salary.pop();
// Why we use pop, we use pop to remove in the end of array, mean 34 will be remove from array
salary.shift();
// shift delete first element

// toString - convert all element to string seperate by cama (,)
salary.toString();

// Insert at the front using unshift
salary.unshift(99);

// access element salary[0] - 99
// console.log(salary.join(" | "));

//if we would like to combind two array all at one usually we use (concat) to combind it
//  first we need to create new varible to store data

const new_array_salary = salary.concat(salary2, salary3);

// copywithin

// new_array_salary.copyWithin(3, 0, 1);

new_array_salary.copyWithin(7, 0, 1);

// console.log(salary.toLocaleString());
// console.log(new_array_salary.join(" "));

// console.log(new_array_salary.length)
// console.log(new_array_salary.toString())

//loop inside array
let sum = 0;
// function processArray(element) {
//   // console.log(element)
//   sum += element;
//   console.log(sum)
// }

// new_array_salary.forEach(function (element) {
// //   console.log(element);
//     sum += element;
//     console.log(sum)
// });

// arrow function with parameter
// new_array_salary.forEach((ele, index, arr) => {
//   //   console.log(ele)
//   sum += ele;

//   console.log(`Index : ${index} + Value: ${ele}`);
//   console.log(`Sum : ${sum}`);
//   console.log(arr.join(" "));
// });

// const ChineseLanguage = ["Mandarin", "Hakka", "Cantaue", "Teochew"];
// console.log(ChineseLanguage.join(" "));
// ChineseLanguage.sort();

// console.log(ChineseLanguage.join(" - "));

// // Revers

// ChineseLanguage.reverse();
// console.log(ChineseLanguage.join(" - "));

// console.log(new_array_salary);
// new_array_salary.sort((a, b) => a - b);
// console.log(new_array_salary);
// new_array_salary.sort((a, b) => b - a);
// console.log(new_array_salary);

// Find

const people = [
  { name: "KK3", age: 17 },
  { name: "Chua Dara", age: 13 },
  { name: "Kevin", age: 25 },
  { name: "witting", age: 25 },
  { name: "小安", age: 26 },
  { name: "阿亮", age: 34 },
];

// Get all object from an array with age > 17

//find only object

const peopleWith17plus = people.filter((ele) => {
  return ele.age >= 17;
});

const peopleWith25 = people.find((ele) => {
  return ele.age == 25;
});

const doubleSalary = new_array_salary.map((ele) => {
  return ele + 2;
});
// console.log(new_array_salary);
// console.log(doubleSalary);

// console.log(typeof(question))

// console.log(peopleWith17plus);
// console.log(peopleWith25);

// console.log(peopleWith25th);
const array1 = [1, 2, 3, 4, 5];
// const even = (ele) => {
//   return ele % 2 === 0;
// };

const even = (element) => element % 2 === 0;

// console.log(array1.some(even));

const arr2 = [1, 2, 3, 4];

const update = arr2.with(0, 5).with(1, 10).with(2, 15).with(3, 20);
// console.log(arr2);
// console.log(update);

const arr3 = [5, 12, 50, 130, 44];
const reversArr3 = arr3.toReversed();
const found = arr3.findLast((ele) => {
  return ele >= 45;
});

console.log(reversArr3);
