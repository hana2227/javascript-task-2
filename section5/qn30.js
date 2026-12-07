let balance = 150000;
let type = "Deposit";
let amount = 50000;
let status = "Active";
let count = 3;

let remainingBalance = balance;

if (status == "Inactive") {
    console.log("Transaction Rejected: Account is inactive");

} else if (amount <= 0) {
    console.log("Transaction Rejected: Invalid amount");

} else {

    if (type == "Deposit") {

        remainingBalance = balance + amount;

        console.log("Deposit Successful");

        if (amount > 500000) {
            console.log("Verification Required");
        }

    } else if (type == "Withdraw") {

        if (count >= 5) {
            console.log("Transaction Rejected: Daily transaction limit exceeded");

        } else if (amount > balance) {
            console.log("Transaction Rejected: Insufficient balance");

        } else {

            remainingBalance = balance - amount;

            console.log("Withdrawal Successful");

            if (remainingBalance < 1000) {
                console.log("Warning: Low Balance");
            }
        }

    } else if (type == "Transfer") {

        if (amount + 100 > balance) {
            console.log("Transaction Rejected: Insufficient balance including transfer fee");

        } else {

            remainingBalance = balance - (amount + 100);

            console.log("Transfer Successful");
            console.log("Transfer Fee: LKR 100");
        }

    } else {
        console.log("Invalid transaction type");
    }
}

console.log("Updated Balance: LKR " + remainingBalance);