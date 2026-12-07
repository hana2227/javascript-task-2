let foodBill = 12000;
let customerType = "VIP";
let paymentMethod = "Card";
let customers = 6;

let discount = 0;
let vipDiscount = 0;
let groupDiscount = 0;
let serviceCharge = 0;


if (foodBill > 10000) {
    discount = foodBill * 10 / 100;
}
else if (foodBill > 5000) {
    discount = foodBill * 5 / 100;
}


if (customerType === "VIP") {
    vipDiscount = foodBill * 5 / 100;
}


if (customers > 5) {
    groupDiscount = foodBill * 5 / 100;
}

let totalDiscount = discount + vipDiscount + groupDiscount;


let discountedBill = foodBill - totalDiscount;


if (paymentMethod === "Card") {
    serviceCharge = discountedBill * 2 / 100;
}

let finalBill = discountedBill + serviceCharge;

console.log("Bill Discount:", discount);
console.log("VIP Discount:", vipDiscount);
console.log("Group Discount:", groupDiscount);
console.log("Total Discount:", totalDiscount);
console.log("Service Charge:", serviceCharge);
console.log("Final Bill:", finalBill);