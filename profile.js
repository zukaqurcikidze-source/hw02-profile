// ეს ფაილი ინახავს ჩემს პროფილს ცვლადებში და ბეჭდავს მას ბარათის სახით

// const - ფაქტები, რომლებიც არ იცვლება
const fullName = "ზურიკო ქურციკიძე"; // string
const city = "ქუთაისი"; 

// let - ფაქტები, რომლებიც იცვლება
let age = 22; // number
let lecturesCompleted = 2; 
let isStudent = true; //boolean
let isAlive = true;
let isFit = false;
let picturesTaken = 83;
let petName = "ზურბაზანი"

//ცვლადის 1ით გაზრდა

lecturesCompleted = lecturesCompleted + 1;

// ბარათი template literal-ებით
console.log(`===== PROFILE CARD =====`);
console.log(`Name: ${fullName}`);
console.log(`City: ${city}`);
console.log(`Age: ${age}`);
console.log(`Lectures completed: ${lecturesCompleted}`);
console.log(`Student: ${isStudent}`);
console.log(`Alive: ${isAlive}`);
console.log(`Fit: ${isFit}`);
console.log(`Pictures taken: ${picturesTaken}`);
console.log(`Pet name: ${petName}`);


// სამი ცვლადის ტიპი
console.log(`typeof fullName: ${typeof fullName}`);
console.log(`typeof age: ${typeof age}`);
console.log(`typeof isStudent: ${typeof isStudent}`);
