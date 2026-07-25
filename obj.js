// Person
// age, name, hieght, weight  date of birth  // property of object
// They call it object
let car = {};
car.wheel = 4;
car.name = "Purches";
car.color = "White";
car.type = "BMW";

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
  car: car,
  fullname: function () {
    return this.first_name + " " + this.last_name;
    // using this refer to ownself or access to own property display own value
  },
  //education array object, this mean object can have multiple array in one object
  edu_background: function () {
    //Practies
    //Return all school name serperate with camma (,)
    //return RUPP - year , ITC, year and JAPAN - year
    let allSchool = " ";
    let allYear = 0;
    for (i = 0; i < this.education.length; i++) {
      if (i == this.education.length - 1) {
        allSchool = `${allSchool + this.education[i].school} - ${this.education[i].year} `;
        // allSchool = allSchool + this.education[i].school + " - " + this.education[1].year
      } else {
        allSchool = `${allSchool + this.education[i].school} - ${this.education[i].year} , `;
      }
    }
    // after process function, we must return value
    return allSchool;
  },
};

// access to property we have to way to access
// object.property
// object["property "]
// console.log(person.education);
// console.log(person["education"]);
// declare empty opbject

// delete car.color
person.education[0].year = 2022;
person.education.push({ school: "PREY VENG", year: 2017 }); // push array to Object function
// console.log(person.fullname());

// console.log(person.edu_background());

module.exports = { person, education: person.education};
