const student = {
  name: "Ifza Mallick",
  rollNo: "26K-0653",
  marks: [88, 91, 85]
};

console.log("Name:", student.name);
console.log("Roll No (bracket):", student["rollNo"]);

const key = "rollNo";
console.log("Roll No (variable key):", student[key]);

student.marks[1] = 94;
student.grade = "A";

console.log("Updated Student Object:", student);