let price1 = 2000;
let qty1 = 5;

let price2 =1500;
let qty2 = 7000;

let price3 = 3000;
let qty3 = 9;

let membership = "Premium";
let payment = "Card";

let total1 = price1 * qty1;
let total2 = price2 * qty2;
let total3 = price3 * qty3;

let subtotal = total1 + total2 + total3;

let discount = 0;
let discountRate = 0;
let extraDiscount = 0;
let cardCharge = 0;
let finalBill = 0;


if (subtotal > 10000) {
    discountRate = 10;

} else if (subtotal > 5000) {
    discountRate = 5;
}

discount = subtotal * discountRate / 100;


if (membership == "Premium") {
    extraDiscount = subtotal * 5 / 100;
}

let totalDiscount = discount + extraDiscount;


if (payment == "Card") {
    cardCharge = (subtotal - totalDiscount) * 2 / 100;
}

finalBill = subtotal - totalDiscount + cardCharge;

let expensiveProduct = "";

if (price1 >= price2 && price1 >= price3) {
    expensiveProduct = "Product 1";

} else if (price2 >= price1 && price2 >= price3) {
    expensiveProduct = "Product 2";

} else {
    expensiveProduct = "Product 3";
}


console.log("Product 1 Total: " + total1);
console.log("Product 2 Total: " + total2);
console.log("Product 3 Total: " + total3);
console.log("Subtotal: " + subtotal);
console.log("Discount: " + totalDiscount);
console.log("Card Charge: " + cardCharge);
console.log("Final Bill: " + finalBill);
console.log("Most Expensive Product: " + expensiveProduct);