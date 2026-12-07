let vehicleType = "Car";
let rentalDays = 10;
let age = 22;
let license = "Yes";

let rate = 0;
let totalCost = 0;
let discount = 0;
let discountAmount = 0;
let finalCost = 0;

// Eligibility check
if (age >= 21 && license === "Yes") {

    // Vehicle rate
    if (vehicleType === "Bike") {
        rate = 2000;
    }
    else if (vehicleType === "Car") {
        rate = 5000;
    }
    else if (vehicleType === "Van") {
        rate = 8000;
    }
    else {
        console.log("Invalid Vehicle Type");
    }

    if (rate > 0) {

        // Calculate total cost
        totalCost = rate * rentalDays;

        // Discount calculation
        if (rentalDays > 15) {
            discount = 20;
        }
        else if (rentalDays > 7) {
            discount = 10;
        }

        discountAmount = totalCost * discount / 100;

        finalCost = totalCost - discountAmount;

        console.log("Daily Rate:", rate);
        console.log("Total Cost:", totalCost);
        console.log("Discount:", discount + "%");
        console.log("Discount Amount:", discountAmount);
        console.log("Final Rental Cost:", finalCost);
    }

}
else {
    console.log("Not Eligible for Vehicle Rental");
}