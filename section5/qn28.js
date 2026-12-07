let attendancePercentage = 80;
let assignmentCompletionPersentage = 90;
let examFee = "Yes";
let account = "Active";

if (attendancePercentage >= 75) {

    if (assignmentCompletionPersentage >= 80) {

        if (examFee == "Yes") {

            if (account == "Active") {
                console.log("Allowed to sit for the examination");

            } else {
                console.log("Rejected: Account is inactive");
            }

        } else {
            console.log("Rejected: Exam fee not paid");
        }

    } else {
        console.log("Rejected: Assignment completion below 80%");
    }

} else {
    console.log("Rejected: Attendance below 75%");
}