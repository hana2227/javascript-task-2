let experience = 3;
let performance = 95;
let attendance = 95;
let projects = 6;


if (experience >= 2 &&
    performance >= 75 &&
    attendance >= 90 &&
    projects >= 5) {

    console.log("Eligible for Promotion");

   
    if (performance > 90) {
        console.log("Senior Promotion");
    }
    else if (performance > 80) {
        console.log("Team Leader Promotion");
    }
    else {
        console.log("Junior Promotion Eligible");
    }

}
else {
    console.log("Not Eligible for Promotion");
}