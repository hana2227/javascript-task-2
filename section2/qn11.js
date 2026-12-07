let deposit = 50000;
let accountType = "Fixed Deposit";
let months = 12;

let rate = 0;
let interest = 0;
let finalBalance = 0;

if (deposit < 10000) {
    console.log("Minimum deposit must be LKR 10,000");

} else {

    if (accountType == "Savings") {
        rate = 5;

    } else if (accountType == "Fixed Deposit") {

        if (months >= 6 && months <= 11) {
            rate = 7;

        } else if (months >= 12 && months <= 23) {
            rate = 8;

        } else if (months >= 24) {
            rate = 10;

        } else {
            console.log("Invalid deposit period");
        }

    } else {
        console.log("Invalid account type");
    }

    if (rate > 0) {
        interest = (deposit * rate * months) / (100 * 12);

        finalBalance = deposit + interest;

        console.log("Deposit Amount: " + deposit);
        console.log("Interest Rate: " + rate + "%");
        console.log("Interest: " + interest);
        console.log("Final Balance: " + finalBalance);
    }
}