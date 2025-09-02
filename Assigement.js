
//Double Values
let d=[1,2,3,4];
let double=d.map(num=>num*2);
console.log("Double is ",double);


//UpperCase
let u=["apple", "banana", "cherry"];
let  upper=u.map(up=>up.toUpperCase());
console.log("Upper Case",upper);

// Length > 5
let l=["hello", "sunshine", "world", "javascript"];
let len=l.filter(le=>le.length>5);
console.log("length >5",len);


//Analyze Student Scores
const students = [
  { name: 'Amit', scores: [80, 75, 90] },
  { name: 'Sara', scores: [60, 70, 65] },
  { name: 'John', scores: [85, 90, 92] },
  { name: 'Chetan', scores: [95, 99, 94] },
];

//Task
//Print the average score of each student using map.
const withAverage = students.map(student => {
  const avg =student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length;
  return { ...student, avg };
});
console.log("Average scores:");
withAverage.forEach(s => console.log(`${s.name}: ${s.avg.toFixed(2)}`));


//Filter students whose average is above 85.
const toppers = withAverage.filter(s => s.avg > 85);

console.log("\nStudents with average > 85:");
toppers.forEach(s => console.log(`${s.name}: ${s.avg.toFixed(2)}`));


//Chain map → filter → forEach to print "Topper: <name> (avg: <avg>)".
console.log("\nTopper List:");
students
  .map(student => {const avg =student.scores.reduce((sum, score) => sum + score, 0) / student.scores.length;
    return { ...student, avg };
  }).filter(s => s.avg > 85).forEach(s => console.log(`Topper: ${s.name} (avg: ${s.avg.toFixed(2)})`));
