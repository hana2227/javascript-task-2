let hanaMarks=93;
let thilhaMarks=85;
let shifaMarks=94;
let highestMarks=Math.max(hanaMarks,thilhaMarks,shifaMarks);
let lowestMarks=Math.min(hanaMarks,thilhaMarks,shifaMarks);
let averageMarks=(hanaMarks+thilhaMarks+shifaMarks)/3;

console.log("Highest marks: " + highestMarks);
console.log("Lowest marks: " + lowestMarks);
console.log("Average marks: " + averageMarks);

if(hanaMarks==thilhaMarks || hanaMarks==shifaMarks || thilhaMarks==shifaMarks){
    console.log("There are ties in the marks.");
 
}
else if(highestMarks>90 ){
    console.log("outstanding class performance");
}
else if(averageMarks<40){
    console.log("class needs improvement");
}
