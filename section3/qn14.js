let stock = 80;
let quantity = 50;
let price = 2000;

let remainingStock = 0;
let totalPrice = 0;

if (stock <= 0) {
    console.log("Out of Stock");

} else if (quantity <= 0) {
    console.log("Invalid Quantity");

} else if (quantity > stock) {
    console.log("Requested quantity exceeds available stock");

} else {

    remainingStock = stock - quantity;
    totalPrice = quantity * price;

    console.log("Remaining Stock: " + remainingStock);
    console.log("Total Price: LKR " + totalPrice);

    if (remainingStock < 5) {
        console.log("Low Stock Alert");
    }

    if (totalPrice > 100000) {
        console.log("Manager Approval Required");
    }
}