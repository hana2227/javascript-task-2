let username = "hana";
let password = "12345";
let accountStatus = "Active";
let failedAttempts = 2;


let correctUsername = "hana";
let correctPassword = "12345";


if (failedAttempts >= 3) {

    console.log("Account Locked");

}
else {

  
    if (accountStatus === "Active") {

        
        if (username === correctUsername &&
            password === correctPassword) {

            console.log("Welcome");

        }
        else {

            console.log("Incorrect Username or Password");

            failedAttempts++;

            console.log("Failed Attempts:", failedAttempts);

            if (failedAttempts >= 3) {
                console.log("Account Locked");
            }

        }

    }
    else {

        console.log("Account is Inactive");

    }

}