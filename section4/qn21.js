let customerPackage = "Premium";
let dataUsage = 120;
let packageLimit = 100;

let usagePercentage = 0;
let extraUsage = 0;
let extraCharge = 0;


usagePercentage = (dataUsage / packageLimit) * 100;


if (usagePercentage < 50) {
    console.log("Normal");
}
else if (usagePercentage <= 80) {
    console.log("Warning");
}
else {
    console.log("Critical Warning");
}


if (dataUsage > packageLimit) {

    extraUsage = dataUsage - packageLimit;

    extraCharge = extraUsage * 100;

    console.log("Extra Usage:", extraUsage, "GB");
    console.log("Extra Charge: LKR", extraCharge);

}
else {
    console.log("No Additional Usage");
}

console.log("Customer Package:", customerPackage);
console.log("Usage Percentage:", usagePercentage + "%");