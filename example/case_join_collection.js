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
  // 2. Join courses
  {
    $lookup: {
      from: "courses",
      localField: "enrollments.courseId",
      foreignField: "_id",
      as: "courseDetails"
    }
  },
  // 3. Project fields ที่ต้องการ
  {
    $project: {
      name: 1,
      email: 1,
      gpa: 1,
      totalCourses: { $size: "$enrollments" },
      courses: {
        $map: {
          input: "$courseDetails",
          as: "course",
          in: {
            name: "$$course.name",
            credits: "$$course.credits",
            grade: {
              $arrayElemAt: [
                { $map: {
                    input: "$enrollments",
                    as: "enroll",
                    cond: { $eq: ["$$enroll.courseId", "$$course._id"] }
                  }
                },
                0
              ]
            }
          }
        }
      }
    }
  },
  { $limit: 5 }
])
