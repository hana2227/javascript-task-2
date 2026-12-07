let purchaseAmount = 12000;
let customerType = "regular";
let membershipStatus = true;
let discount = 0;
let discountAmount = 0;
let finalBill = 0;

if (purchaseAmount > 50000) {
    discount = 15;
} else if (purchaseAmount > 25000) {
    discount = 10;
} else if (purchaseAmount > 10000) {
    discount = 5;
} else {
    discount = 0;
}

if (customerType === "premium" && membershipStatus === true) {
    discount = discount + 5;
}

// discount final aana apram calculate pannanum
discountAmount = purchaseAmount * discount / 100;
finalBill = purchaseAmount - discountAmount;

console.log("Purchase Amount: LKR " + purchaseAmount);
console.log("Customer Type: " + customerType);
console.log("Membership Status: " + membershipStatus);
console.log("Discount Percentage: " + discount + "%");
console.log("Discount Amount: LKR " + discountAmount);
console.log("Final Bill: LKR " + finalBill);