const express = require("express");
const router = express.Router();
const studentController = require("../controllers/studentController");

// get all students
router.get("/", studentController.getAllStudents);

// add new student
router.post("/", studentController.addStudent);

module.exports = router;