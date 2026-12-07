let age = 45;
let temperature = 39;
let heartRate = 115;
let oxygenLevel = 92;

if (age >= 18) {

    
    if (temperature >= 40 || heartRate >= 130 || oxygenLevel < 90) {
        console.log("Emergency");
    }
    else if (temperature >= 38 || heartRate >= 110 || oxygenLevel < 94) {
        console.log("High Priority");
    }
    else {
        console.log("Normal Priority");
    }

}
else {

    
    if (temperature >= 40 || heartRate >= 130 || oxygenLevel < 90) {
        console.log("Emergency");
    }
    else if (temperature >= 38 || heartRate >= 110 || oxygenLevel < 94) {
        console.log("High Priority");
    }
    else {
        console.log("Normal Priority");
    }
}