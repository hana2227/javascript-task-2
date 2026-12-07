let price = 5000;
let quantity = 10;
let membership = "Premium";
let location =" Ampara";

let subtotal = 0;
let discount = 0;
let delivery = 0;
let finalBill = 0;

if (quantity <= 0) {
    console.log("Invalid quantity");

} else {

    subtotal = price * quantity;

    if (subtotal > 20000) {
        delivery = 0;
    } else {
        delivery = 500;
    }

    if (membership == "Premium") {
        discount = subtotal * 10 / 100;
    } else {
        discount = 0;
    }

    finalBill = subtotal - discount + delivery;

    console.log("Subtotal: " + subtotal);
    console.log("Discount: " + discount);
    console.log("Delivery Charge: " + delivery);
    console.log("Final Bill: " + finalBill);

    if (finalBill > 50000) {
        console.log("Manager Approval Required");
    } else {
        console.log("Manager Approval Not Required");
    }
}