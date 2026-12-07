let age = 30;
let annualIncome = 2500000;
let coverageAmount = 1000000;
let previousClaims = 4;

let premiumRate = 0;
let extraRate = 0;
let discountRate = 0;
let totalRate = 0;
let annualPremium = 0;


if (age < 25) {
    premiumRate = 15;
}
else if (age <= 40) {
    premiumRate = 10;
}
else {
    premiumRate = 12;
}


if (previousClaims > 3) {
    extraRate = 5;
}


if (annualIncome > 2000000) {
    discountRate = 5;
}


totalRate = premiumRate + extraRate - discountRate;

annualPremium = coverageAmount * totalRate / 100;

console.log("Base Premium Rate:", premiumRate + "%");
console.log("Extra Rate:", extraRate + "%");
console.log("Discount Rate:", discountRate + "%");
console.log("Total Premium Rate:", totalRate + "%");
console.log("Annual Premium: LKR", annualPremium);