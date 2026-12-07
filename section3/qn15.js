let salary = 50000;
let years = 6;
let rating = 5;
let attendance = 98;

let bonus = 0;
let serviceBonus = 0;
let ratingBonus = 0;
let extraBonus = 0;

// Check attendance
if (attendance < 80) {
    bonus = 0;
    console.log("No Bonus");
}
else {

    // Service bonus
    if (years > 10) {
        serviceBonus = 20;
    }
    else if (years > 5) {
        serviceBonus = 10;
    }

    // Performance bonus
    if (rating === 5) {
        ratingBonus = 10;
    }

    // Additional bonus
    if (attendance > 95 && rating === 5) {
        extraBonus = 5;
    }

    // Total bonus percentage
    bonus = serviceBonus + ratingBonus + extraBonus;
}

let bonusAmount = salary * bonus / 100;
let finalSalary = salary + bonusAmount;

console.log("Total Bonus Percentage:", bonus + "%");
console.log("Bonus Amount:", bonusAmount);
console.log("Final Salary:", finalSalary);