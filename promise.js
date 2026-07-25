// Promise

//Javscript : i promiseyou a result
// return type: Pormise<Type>
//Need sometimes to progress
// FIns some name in database, 10MB, it's take sometimes to proecss
// const person = db.find("SENG DEV") // return type promise
// when the operation is ready

/* 
    > person.age
    > person.dateObBirth 
    > person.name
*/
const fetchData = new Promise((resolve, reject) => {
  const success = true;

  setTimeout(() => {
    if (success) {
      resolve("Data loaded!");
    } else {
      reject("Something went wrong");
    }
  }, 1000);
});

// fetchData
//   .then((data) => console.log(data))
//   .catch((error) => console.log(error))
//   .finally(() => console.log("Finall Data"));

// const success = true;
// const person = {
//   id: 1107,
//   name: "SENG DEV",
//   age: 27,
// };
const { students } = require("./student");
// const db = {
//   find: (name) => {
//     return (result = new Promise((resolve, reject) => {
//       // When the operateion is successsful
//       //DB logic
//       setTimeout(() => {
//         if (name.includes("1")) {
//           reject("No name include in this number    ");
//         } else {
//           const person = students.find((value) => {
//             return value.name == name;
//           });
//           resolve(person);
//         }
//       }, 3000);
//     }));
//   },
// };

// const db = {
//   find: (name) => {
//     return new Promise((resolve, reject) => {
//       setTimeout(() => {
//         if (name.includes("1")) {
//           reject("Name cannot include the number 1");
//         } else {
//           const person = students.find((value) => value.name == name);
//           if (person) {
//             resolve(person);
//           } else {
//             reject(`No student found with name "${name}"`);
//           }
//         }
//       }, 1000);
//     });
//   },
// };

const db = {
  find: (name) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const search = name.toLowerCase();

        const person = students.find((value) => {
          const first = value.first_name.toLowerCase();
          const last = value.last_name.toLowerCase();
          const fullName = `${first} ${last}`;

          return first === search || last === search || fullName === search;
        });

        if (person) {
          resolve(person);
        } else {
          reject(`No Student found with the name : ${name}`);
        }
      }, 50);
    });
  },
};

async function main() {
  try {
    const person = await db.find("seng 1");
    console.log("hey");
    console.log(person);
  } catch (error) {
    console.log(error);
  }
}
main();

// console.log("Execute this line");
// console.log("Execute this line2");
// console.log("Execute this line3");
