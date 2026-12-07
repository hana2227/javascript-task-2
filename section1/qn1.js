let maths =90;
let science = 90;
let english = 95;
let total = maths + science + english;
let average = total / 3;

console.log("Total marks: " + total);
console.log("Average marks: " + average);

if(maths<35 || science<35 || english<35){
    console.log("Result: Fail");
} 
else if(average>=75){
    console.log("Result: Distinction");
}
else if(average>=65){
    console.log("Result: credit");
}
else if(average>=50){
    console.log("Result: pass");
}
else{
    console.log("Result: Fail");
}

if(maths>=90 && science>=90 && english>=90){
    console.log("   Excellent performance ");
}
    

