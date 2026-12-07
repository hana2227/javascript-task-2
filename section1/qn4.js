let mathamatics=93;
let science=85;
let english=94;
let monthlyIncome=250000;
let averageMarks=(mathamatics+science+english)/3;

console.log("Average marks: " + averageMarks);

if(averageMarks>=85 && monthlyIncome<=100000){
    console.log("Eligible for 100% scholarship");
}
else if(averageMarks>=75 && monthlyIncome<=150000){
    console.log("Eligible for 50% scholarship")
}
else if (averageMarks >= 75 && monthlyIncome > 150000) {
    console.log("Not eligible because monthly income is too high");
}
else {
    console.log("Reject");
}
