
let sub1 = Number(prompt("Enter marks fo Subject 1:"));
let sub2 = Number(prompt("Enter marks fo Subject 2:"));
let sub3 = Number(prompt("Enter marks fo Subject 3:"));
let sub4 = Number(prompt("Enter marks fo Subject 4:"));
let sub5 = Number(prompt("Enter marks fo Subject 5:"));

let totalMarks = sub1 + sub2 + sub3 + sub4 + sub5;
let average = totalMarks / 5;

let grade = "";

if (average >= 90) {
    grade = "A+";
} 
else if (average >= 80) {
    grade = "A";
} 
else if (average >= 70) {
    grade = "B";
} 
else if (average >= 60) {
    grade = "C";
} 
else if (average >= 50) {
    grade = "D";
} 
else {
    grade = "F";
}

alert(
    "--- Your Results ---\n" +
    "Total Marks: " + totalMarks + "\n" +
    "Average Score: " + average + "\n" +
    "Final Grade: " + grade
);