CREATE DATABASE CollegeDB;
USE CollegeDB;

CREATE TABLE Student (
    RollNo INT PRIMARY KEY,
    Name VARCHAR(50),
    Age INT,
    City VARCHAR(50)
);

INSERT INTO Student VALUES
(1, 'Pallavi', 20, 'Kolhapur'),
(2, 'Rahul', 21, 'Pune'),
(3, 'Sneha', 20, 'Sangli');

SELECT * FROM Student;

SELECT * FROM Student
WHERE RollNo = 1;

UPDATE Student
SET City = 'Mumbai'
WHERE RollNo = 1;
