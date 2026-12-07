let accountBalance = 10000;
let withdrawalAmount = 9500;
let accountStatus = "active";
let dailyWithdrawalLimit = 10000;
let balanceAfterWithdrawal = accountBalance - withdrawalAmount;

if (accountStatus === "active") {
    if (withdrawalAmount > 0) {

        if (withdrawalAmount <= dailyWithdrawalLimit) {

            if (withdrawalAmount <= accountBalance) {

                if (balanceAfterWithdrawal < 1000) {

                    console.log("low balance alert: Your account balance will be below the minimum required balance after this withdrawal.");

                }
                else {
                    console.log("Withdrawal successful. Your new account balance is: " + balanceAfterWithdrawal);
                }
            }
            else {
                console.log("Insufficient funds in the account.");
            }

        }
        else {
            console.log("Withdrawal amount exceeds the daily limit.");
        }
    }
    else {
        console.log("Withdrawal amount must be greater than zero.");
    }

}
else {
    console.log("Account is inactive. Please contact the bank.");
}
