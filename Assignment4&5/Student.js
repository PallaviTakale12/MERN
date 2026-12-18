
const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];

// 1. Display all student records
console.log("1. All Student Records");
console.log(students);


// 2. Display name, email and course using map()
console.log("2. Student Name, Email and Course");

const studentDetails = students.map(student => {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});

console.log(studentDetails);


// 3. Display MERN Stack students using filter()
console.log("3. MERN Stack Students");

const mernStudents = students.filter(student => {
    return student.course === "MERN Stack";
});

console.log(mernStudents);


// 4. Display students scoring more than 75 marks
console.log("4. Students Scoring More Than 75 Marks");

const highScorers = students.filter(student => {
    return student.marks > 75;
});

console.log(highScorers);


// 5. Find student whose ID is 3 using find()
console.log("5. Student With ID 3");

const student = students.find(student => {
    return student.id === 3;
});

console.log(student);


// 6. Sort students by marks in descending order
console.log("6. Students Sorted By Marks (Descending)");

const sortedStudents = [...students].sort((a, b) => {
    return b.marks - a.marks;
});

console.log(sortedStudents);


// 7. Display student names in uppercase using map()
console.log("7. Student Names In Uppercase");

const upperCaseNames = students.map(student => {
    return student.name.toUpperCase();
});

console.log(upperCaseNames);
