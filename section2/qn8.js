let age =22;
let monthlySalary = 15000;
let monthlyLoanPayments = 8000;
let requestedLoanAmount = 100000;
let loanpercentage = (monthlyLoanPayments / monthlySalary) * 100;

if(age >= 21 && age <= 60){
    if(monthlySalary >= 3000){

        if(monthlyLoanPayments <= 50000){

            if(loanpercentage <= 40){

                console.log("Loan approved.");

            } 
            else {

                console.log("Loan rejected. Requested amount exceeds limit.");
            }
        }
         else {

            console.log("Loan denied. Monthly loan payments are too high.");
        }
    } else {

        console.log("Loan rejected. Monthly salary is insufficient.");
    }
}
 else {

    console.log("Loan rejected. Age is not within the acceptable range.");
}