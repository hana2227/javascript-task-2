let basicSalary = 20000;
let overtimeHours = 4;
let category = "stor keeper";

let overtimePayment = 0;
let allowance = 0;
let grossSalary = 0;
let tax = 0;
let netSalary = 0;

overtimePayment = overtimeHours * 500;

if (basicSalary > 100000) {
    allowance = basicSalary * 20 / 100;
}

grossSalary = basicSalary + overtimePayment + allowance;

if (grossSalary > 200000) {
    tax = grossSalary * 10 / 100;
} else {
    tax = 0;
}

netSalary = grossSalary - tax;

console.log("Basic Salary: " + basicSalary);
console.log("Overtime Payment: " + overtimePayment);
console.log("Allowance: " + allowance);
console.log("Gross Salary: " + grossSalary);
console.log("Tax: " + tax);
console.log("Net Salary: " + netSalary);