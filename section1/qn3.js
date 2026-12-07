let totalWorkingDays = 24;
let attendadDays = 19;
let assingmentCompletedPercentage = 80;
let attendancePercentage = (attendadDays / totalWorkingDays) * 100;
console.log(attendancePercentage);

if (attendancePercentage >= 90 && assingmentCompletedPercentage >= 80) {
    console.log("Exxelent");

}
else if (attendancePercentage >= 75) {
    if (assingmentCompletedPercentage >= 80) {
        console.log("Eligible for exam");
    }
    else {
        console.log("Not eligible for exam because of low assignment completion percentage");
    }
}
else if (attendancePercentage >= 60) {
    console.log("Warning");

}
else {
    console.log("Not eligible for exam");
}