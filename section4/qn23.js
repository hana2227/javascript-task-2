let vehicleType = "Car";
let speedLimit = 60;
let actualSpeed = 85;
let previousViolations = 4;

let excessSpeed = 0;
let fine = 0;


excessSpeed = actualSpeed - speedLimit;


if (excessSpeed <= 0) {
    fine = 0;
    console.log("No Fine");
}
else if (excessSpeed <= 10) {
    fine = 1000;
}
else if (excessSpeed <= 20) {
    fine = 2000;
}
else {
    fine = 5000;
}


if (previousViolations > 3) {
    console.log("High Risk Driver");
}
else {
    console.log("Normal Driver");
}

console.log("Vehicle Type:", vehicleType);
console.log("Excess Speed:", excessSpeed, "km/h");
console.log("Fine Amount: LKR", fine);