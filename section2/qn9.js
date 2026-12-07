let units = 150;


if (units <= 30) {
    bill = units * 8;
} else if (units <= 60) {
    bill = (30 * 8) + (units - 30) * 10;
} else if (units <= 100) {
    bill = (30 * 8) + (30 * 10) + (units - 60) * 16;
} else {
    bill = (30 * 8) + (30 * 10) + (40 * 16) + (units - 100) * 25;
}

// Apply a 10% surcharge if the units consumed exceed 100
if (units > 100) {
    bill = bill + (bill * 10 / 100);
}

console.log("Units: " + units);
console.log("Final bill: LKR " + bill);

if (bill > 5000) {
    console.log("High Electricity Usage");
}

if (units < 0) {
    console.log("Invalid input: Units cannot be negative.");
}
else {
    let bill = 0;
}
