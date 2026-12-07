let age = 20;
let ticketClass = "Business";
let distance = 1200;
let studentStatus = "Yes";

let rate = 0;
let ticketPrice = 0;
let discount = 0;
let discountAmount = 0;
let extraCharge = 0;
let finalPrice = 0;


if (ticketClass === "Economy") {
    rate = 15;
}
else if (ticketClass === "Business") {
    rate = 30;
}
else if (ticketClass === "First Class") {
    rate = 50;
}
else {
    console.log("Invalid Ticket Class");
}


if (rate > 0) {

    ticketPrice = rate * distance;

   
    if (age < 12) {
        discount = 20;
    }
    else if (studentStatus === "Yes") {
        discount = 10;
    }

    discountAmount = ticketPrice * discount / 100;

   
    if (distance > 1000) {
        extraCharge = 2000;
    }

    
    finalPrice = ticketPrice - discountAmount + extraCharge;

    console.log("Ticket Price:", ticketPrice);
    console.log("Discount:", discount + "%");
    console.log("Discount Amount:", discountAmount);
    console.log("Extra Charge:", extraCharge);
    console.log("Final Ticket Price:", finalPrice);
}