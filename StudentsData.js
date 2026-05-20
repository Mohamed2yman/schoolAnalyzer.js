let schoolData = {
  payload: {
    schoolMainData: {
      schoolInfo: "Future School",
      systemVersion: "EDU TrackV2.1",
      DateInfo: "April, 30, 2026",
    },
    DataBlocks: [
      {
        department: "Science",
        content: {
          records: [
            {
              studentProfile: {
                identity: {
                  code: "ST-101",
                  name: "Ali Hassan",
                  age: 20,
                },
                subjects: [
                  {
                    subjectName: "Math",
                    score: 90,
                  },
                  {
                    subjectName: "Physics",
                    score: 85,
                  },
                ],
                totalScore: 175,
              },
            },
          ],
        },
      },
      {
        department: "Literature",
        content: {
          records: [
            {
              studentProfile: {
                identity: {
                  code: "ST-202",
                  name: "Sara Ahmed",
                  age: 19,
                },
                subjects: [
                  {
                    subjectName: "Arabic",
                    score: 88,
                  },
                  {
                    subjectName: "History",
                    score: 92,
                  },
                ],
                totalScore: 180,
              },
            },
          ],
        },
      },
    ],
  },
};

let topStudent = null;
let total = 0;

console.log("\n");
const schoolMainData_var = schoolData.payload.schoolMainData;
console.log("_______School info_______ \n");
Object.keys(schoolMainData_var).forEach((key) => {
  console.log(`${key} : ${schoolMainData_var[key]}`);
});
console.log("\n");
console.log("_______Departments as an array_______\n");
const department_var = schoolData.payload.DataBlocks.map(
  (blocks) => blocks.department,
);


department_var.forEach((dept) => {
  console.log(`Department : ${dept}`);
});

console.log("\n");

console.log("_______Students inside each departemnt_______\n");
schoolData.payload.DataBlocks.forEach((block) => {
  console.log(`Department : ${block.department}`);
  block.content.records.forEach((record) => {
    const student = record.studentProfile.identity;
    console.log(`Student name : ${student.name}`);
    console.log(`Student code : ${student.code}`);
    console.log(`Student age  : ${student.age} \n`);
  });
});
console.log("\n");
console.log("_______Subjects_______\n");
schoolData.payload.DataBlocks.forEach((block) => {
  console.log(`Department : ${block.department}\n`);

  block.content.records.forEach((record) => {
    const subjects = record.studentProfile.subjects;
    subjects.forEach((sub) => {
      const name = sub.subjectName;
      const score = sub.score;
      console.log(`Subject details : ${name} , ${score}`);
  
    });
    
    const currentTotal = subjects.reduce((sum, sub) => sum + Number(sub.score),0);
      console.log(
        `Total Score for ${record.studentProfile.identity.name}: ${currentTotal}`,
      );

    if (currentTotal > total) {
      total = currentTotal;
      topStudent = record.studentProfile.identity.name;
    }
    
    console.log("\n");
  });
});

console.log(`Top Student: ${topStudent} - Total Score: ${total}`);










// الحجات  الي عملتها 
 //Readability
 // Modern Syntax
 //Data Integrity:
 //Error Handling ممكن اضيف 
 // زي  try- catch
