db.students.aggregate([
  // 1. Join enrollments
  {
    $lookup: {
      from: "enrollments",
      localField: "_id",
      foreignField: "studentId",
      as: "enrollments"
    }
  },
  // 2. Join courses (ได้ name + credits)
  {
    $lookup: {
      from: "courses",
      localField: "enrollments.courseId",
      foreignField: "_id",
      as: "courses"
    }
  },
  // 3. Project เฉพาะ course.name + course.credits
  {
    $addFields: {
      courseList: {
        $map: {
          input: "$courses",
          as: "course",
          in: {
            name: "$$course.name",
            id: "$$course._id"
          }
        }
      }
    }
  },
  {
    $project: {
      studentName: "$name",
      year: 1,
      totalCredits: {
        $sum: {
          $map: {
            input: "$courseList",
            as: "course",
            in: "$$course.id"
          }
        }
      },
      courses: "$courseList"
    }
  },
  { $limit: 5 }
])
