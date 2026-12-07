let age =19;
let qualification = "O-level";
let experience = true;
let courseBudget = 10000;
let courseFee ;


if(age>16){
    if(qualification==="A-level" || qualification==="above"){
        if(experience===true ){
             courseFee=50000;
            console.log(" Eligible for advanced programming");
            
        }
        else{
            courseFee=30000;
            console.log(" Eligible for Bigginer programming");
            
        }
    }
    else if(qualification==="O-level"){
        if(age>=18 ){
            courseFee=20000;
            console.log("Eligible for basic programming");
           
        }
        else{
            console.log("Not eligible for basic programming");
        }
    }
}
else{
    console.log("Reject");
}


if(courseBudget>=courseFee){
    console.log("You can enroll for the course because your budget is greater than the course fee");
}
else{
    console.log("You cannot enroll for the course because your budget is less than the course fee");
}