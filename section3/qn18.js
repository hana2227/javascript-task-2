let currentStock = 30;
let minimumStock = 50;
let sellingPrice = 1500;
let purchasePrice = 1200;
let budget = 100000;

let requiredQuantity = 0;
let purchaseCost = 0;
let profitPerUnit = 0;
let profitMargin = 0;


if (currentStock < minimumStock) {

  
    requiredQuantity = 100 - currentStock;

   
    purchaseCost = requiredQuantity * purchasePrice;

    console.log("Required Quantity:", requiredQuantity);
    console.log("Purchase Cost:", purchaseCost);

   
    if (budget >= purchaseCost) {
        console.log("Budget is Sufficient");
    }
    else {
        console.log("Insufficient Budget");
    }

}
else {
    console.log("Stock Level is Sufficient");
}


profitPerUnit = sellingPrice - purchasePrice;

profitMargin = (profitPerUnit / sellingPrice) * 100;

console.log("Profit Per Unit:", profitPerUnit);
console.log("Profit Margin:", profitMargin + "%");

if (profitMargin < 10) {
    console.log("Low Profit Margin");
}