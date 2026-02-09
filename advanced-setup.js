// ✅ Reset + Full Setup
use classdb
db.students.drop()
db.courses.drop() 
db.enrollments.drop()

// 1. Courses (20 รายวิชา - เหมือนเดิม)
db.courses.insertMany([
  {_id:"MATH101",name:"Calculus I",credits:3,capacity:30,department:"Mathematics"},
  {_id:"PHYS101",name:"Physics I",credits:4,capacity:25,department:"Physics"},
  {_id:"CS201",name:"Data Structures",credits:3,capacity:35,department:"Computer Science"},
  {_id:"CS301",name:"Database Systems",credits:3,capacity:28,department:"Computer Science"},
  {_id:"ENG101",name:"English Composition",credits:3,capacity:40,department:"English"},
  {_id:"MATH201",name:"Calculus II",credits:3,capacity:25,department:"Mathematics"},
  {_id:"PHYS201",name:"Physics II",credits:4,capacity:22,department:"Physics"},
  {_id:"ECON101",name:"Microeconomics",credits:3,capacity:32,department:"Economics"},
  {_id:"CS202",name:"Algorithms",credits:3,capacity:30,department:"Computer Science"},
  {_id:"STAT101",name:"Statistics I",credits:3,capacity:28,department:"Mathematics"},
  {_id:"CS302",name:"Web Development",credits:3,capacity:35,department:"Computer Science"},
  {_id:"MATH301",name:"Linear Algebra",credits:3,capacity:20,department:"Mathematics"},
  {_id:"PHYS301",name:"Electromagnetism",credits:4,capacity:18,department:"Physics"},
  {_id:"MGMT101",name:"Principles of Management",credits:3,capacity:40,department:"Business"},
  {_id:"PSYCH101",name:"Intro to Psychology",credits:3,capacity:45,department:"Psychology"},
  {_id:"CS303",name:"Machine Learning",credits:3,capacity:25,department:"Computer Science"},
  {_id:"CHEM101",name:"General Chemistry",credits:4,capacity:24,department:"Chemistry"},
  {_id:"HIST101",name:"World History",credits:3,capacity:38,department:"History"},
  {_id:"ART101",name:"Intro to Art",credits:3,capacity:50,department:"Art"},
  {_id:"BIO101",name:"Biology I",credits:4,capacity:26,department:"Biology"}
])

// 2. Students (50 คน + department)
const students = [];
const thaiNames = ["สมชาย","นиса","ปรีชา","อรัญญา","ธนงศักดิ์","จันทร์เพ็ญ","วิชัย","สุนีย์","ประดิษฐ์","มินตรา"];
const depts = ["Computer Science","Mathematics","Physics","Business","English"];

for(let i = 0; i < 50; i++) {
  students.push({
    name: `${thaiNames[i%10]} ${i+1}`,
    email: `student${i}@wu.ac.th`,
    year: Math.floor(i/12)+1,  // ~12-13 ต่อปี
    gpa: Number((2.5 + Math.random()*1.5).toFixed(1)),
    department: depts[Math.floor(Math.random()*5)],
    enrolledCourses: [
      `CS${201+Math.floor(Math.random()*10)}`.slice(0,6),
      `MATH${101+Math.floor(Math.random()*3)*100}`.slice(0,6),
      Math.random()>0.5 ? `ENG101` : `PHYS${101+Math.floor(Math.random()*3)*100}`.slice(0,6)
    ].slice(0, Math.floor(Math.random()*3)+1)  // 1-3 courses
  });
}
db.students.insertMany(students);

// 3. Enrollments (200 records - สำคัญสำหรับ $lookup)
const enrollments = [];
for(let i = 0; i < 200; i++) {
  enrollments.push({
    studentId: db.students.aggregate([{$sample:{size:1}}]).next()._id,
    courseId: db.courses.aggregate([{$sample:{size:1}}]).next()._id,
    grade: Number((1.5 + Math.random()*2.5).toFixed(1)),
    semester: `2026-${i%2+1}`,  // 2026-1, 2026-2
    enrolledAt: new Date()
  });
}
db.enrollments.insertMany(enrollments);

print("✅ Advanced Dataset Ready!");
print("📊 students:", db.students.countDocuments());
print("📚 courses:", db.courses.countDocuments());
print("🎫 enrollments:", db.enrollments.countDocuments());
