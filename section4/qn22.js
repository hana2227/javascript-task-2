let currentBalance = 200;
let rechargeAmount = 1500;
let customerType = "Premium";

let bonus = 0;
let rechargeBonus = 0;
let premiumBonus = 0;
let totalBonus = 0;
let finalBalance = 0;


if (rechargeAmount > 0) {

    
    if (rechargeAmount > 1000) {
        rechargeBonus = rechargeAmount * 10 / 100;
    }
    else if (rechargeAmount > 500) {
        rechargeBonus = rechargeAmount * 5 / 100;
    }

    
    if (customerType === "Premium") {
        premiumBonus = rechargeAmount * 5 / 100;
    }

   
    totalBonus = rechargeBonus + premiumBonus;

    
    finalBalance = currentBalance + rechargeAmount + totalBonus;

    console.log("Recharge Bonus:", rechargeBonus);
    console.log("Premium Bonus:", premiumBonus);
    console.log("Total Bonus:", totalBonus);
    console.log("Final Balance:", finalBalance);

}
else {
    console.log("Invalid Recharge Amount");
}