// Auto-generate 50 students + enrollments
const names = ["John", "Jane", "Bob", "Alice", "Charlie", "Somchai", "Nisa", "Preecha", "Aranya", "Thanongsak"];
const courses = ["MATH101", "PHYS101", "CS201", "CS301", "ENG101", "MATH201", "CS202", "STAT101", "CS302", "CS303"];
const years = [1,1,1,2,2,2,3,3,4,4];
const gpas = [2.5, 2.8, 3.0, 3.2, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9];

let students = [];
for(let i = 0; i < 50; i++) {
  students.push({
    name: `${names[i%10]} ${i+1}`,
    email: `student${i}@wu.ac.th`,
    year: years[Math.floor(i/5)%10 + 1],
    gpa: parseFloat((2.5 + Math.random()*1.5).toFixed(1)),
    enrolledCourses: [courses[Math.floor(Math.random()*10)], courses[Math.floor(Math.random()*10)]]
  });
}

db.students.insertMany(students);
console.log("✅ Generated 50 students");
console.log("📊 Ready for Aggregation Labs!");
