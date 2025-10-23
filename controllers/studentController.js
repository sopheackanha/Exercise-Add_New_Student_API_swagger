const students = require("../data/students");

// get all students
function getAllStudents(req, res) {
    res.status(200).json(students.list);
};

// add new student
function addStudent(req, res) {
    const { id, name, age } = req.body;

    // input validation
    if (id == null || !name || age == null) {
        return res.status(400).json({
            error: "All fields (id, name, age) are required :(",
        });
    }

    // check duplicate id
    const exists = students.list.find((student) => student.id === id);
    if (exists) {
        return res.status(400).json({
            error: `Student with id ${id} already exists.`,
        });
    }

    // add student
    const newStudent = { id, name, age };
    students.list.push(newStudent);

    res.status(201).json({
        message: "Student added successfully!",
        student: newStudent,
    });
};

module.exports = { getAllStudents, addStudent };