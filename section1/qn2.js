let age = 22;
let mathematicsMarks = 90;
let scienceMarks = 85;
let englishMarks = 95;
let averageMarks = (mathematicsMarks + scienceMarks + englishMarks) / 3;

if (age >= 18) {
    if (mathematicsMarks >= 60) {
        if (scienceMarks >= 50) {
            if (englishMarks >= 50) {
                if (averageMarks >= 80) {
                    console.log("Student is eligible for the scholarship.");
                }
                else if (averageMarks >= 65) {
                    console.log("Student is eligible for the Direct admission.");
                }
                else {
                    console.log("Student is not eligible for the normal admission.");
                }
            }
            else {
                console.log("Student is not eligible for the course because of low english marks.");
            }
        }
        else {
            console.log("Student is not eligible for the course because of low science marks.");
        }
    }
    else {
        console.log("Student is not eligible for the course because of low mathematics marks.");
    }
}
else {
    console.log("Student is not eligible for the course.");
}