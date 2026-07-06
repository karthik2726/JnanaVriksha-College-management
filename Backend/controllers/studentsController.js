const Student = require('../Modules/studentModel');

// GET /api/students
const getStudents = async (req, res) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    res.json(students);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// GET /api/students/:rollNo
const getStudent = async (req, res) => {
  try {
    const student = await Student.findOne({ rollNo: req.params.rollNo });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// POST /api/students
const createStudent = async (req, res) => {
  try {
    const { rollNo, name, email, department, semester, cgpa, attendance, marks } = req.body;
    const exists = await Student.findOne({ rollNo });
    if (exists) return res.status(400).json({ message: 'Student with this roll number already exists' });

    const s = new Student({ rollNo, name, email, department, semester, cgpa, attendance, marks });
    await s.save();
    res.status(201).json(s);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// PUT /api/students/:rollNo
const updateStudent = async (req, res) => {
  try {
    const { rollNo } = req.params;
    const data = req.body;
    const student = await Student.findOneAndUpdate({ rollNo }, data, { new: true });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json(student);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// DELETE /api/students/:rollNo
const deleteStudent = async (req, res) => {
  try {
    const { rollNo } = req.params;
    const student = await Student.findOneAndDelete({ rollNo });
    if (!student) return res.status(404).json({ message: 'Student not found' });
    res.json({ message: 'Student deleted' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent
};
