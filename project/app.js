// // import { includeKeys, excludeKeys } from "filter-obj";
// const filterObj = require("filter-obj");

// console.log(filterObj);

// // const isEven = require("is-even");
// // console.log(isEven(2));
// import dayjs from "dayjs";

// console.log(dayjs().format("YYYY-MM-DD-TT"));

// import { format } from "date-and-time";
// console.log(format(new Date(), "ddd, MMM DD YYYY"));

// import generateQR from "our-qr-generator";

// generateQR().catch((error) => {
//   console.error("Error:", error.message);
// });


import translate from "translate";

translate.engine = "google";
translate.key = process.env.DEEPL_KEY;

const text = await translate("Hello world", "khm");
console.log(text);
// "Hola mundo"