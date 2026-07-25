// Destruction - Destroy // Popular for fron-end

const person = {
  age: 22,
  first_name: "SENG",
  last_name: "Dev",
  height: 165,
  weight: 60,
  education: [
    { school: "RUPP", year: 2021 }, // index 0
    { school: "ITC", year: 2025 }, //index 1
    { school: "JAPAN", year: 2026 }, // index 2
  ],
  married: false,
  fullname: function () {
    return this.first_name + " " + this.last_name;
  },

  edu_background: function () {
    let allSchool = " ";
    let allYear = 0;
    for (i = 0; i < this.education.length; i++) {
      if (i == this.education.length - 1) {
        allSchool = `${allSchool + this.education[i].school} - ${this.education[i].year} `;
      } else {
        allSchool = `${allSchool + this.education[i].school} - ${this.education[i].year} , `;
      }
    }
    return allSchool;
  },
};
// console.log(person.age)

// const { age, first_name, education, year } = person;

const { education, ...newPerson } = person;

// console.log(newPerson);

// console.log(
//   `Age : ${age} and my name is :${first_name} I'm learning in ${education[1].school} and i study on ${education[0].year}`,
// );

let salary = [23, 34, 54, 64, 67, 74, 74, 34, 75, 98, 20, 65];

const [firstSalary, ...theRest] = salary;

console.log(firstSalary, secondSalary);
