// Part 1
// Tonnage Validation
console.log("----------------part 1 Exercise 1---------------------");
let procurementTonnage = 900;
console.log(`procurementTonnage(900) >= 1000: ${procurementTonnage >= 1000}`);

procurementTonnage = 2000;
console.log(`procurementTonnage(2000) >= 1000: ${procurementTonnage >= 1000}`);
console.log();

// Strictness check
console.log("----------------part 1 Exercise 2---------------------");
let costStr = '5000';
let costNum = 5000;

console.log(`'5000' == 5000: ${costStr == costNum}`);
console.log(`'5000' === 5000: ${costStr === costNum}`);

//         Why is === safer?
//  - avoids automatic type coercion
//  - Makes code more predictable
//  - Makes bugs easier to track

console.log();

// Part 2
// Complex Validation
console.log("----------------part 2 Exercise 3---------------------");
let dealerName = "John Doe";
let costUgx = 4000;

let isValid = dealerName.length >=2 && (costUgx >= 10000);
console.log(`dealerName.length(8) >=2 && costUgx(4000) >= 10000: ${isValid}`); 

costUgx = 12000;
isValid = dealerName.length >=2 && costUgx >= 10000;
console.log(`dealerName.length(8) >=2 && costUgx(12000) >= 10000: ${isValid}`); 
console.log();

// Date Logging
console.log("----------------part 2 Exercise 4---------------------");
const now = new Date(); // current date and time
const d = now.getDate(); // day of month
const m = now.getMonth() + 1 ; // fix 0-index
const y = now.getFullYear(); // 4-digit year 

const today = `${d}/${m}/${y}`;
console.log(`Sale on: ${today}`);