const express = require('express');
const {
  getStudents,
  getStudent,
  createStudent,
  updateStudent,
  deleteStudent
} = require('../controllers/studentsController');

const router = express.Router();

// GET /api/students
router.get('/', getStudents);
// GET /api/students/:rollNo
router.get('/:rollNo', getStudent);
// POST /api/students
router.post('/', createStudent);
// PUT /api/students/:rollNo
router.put('/:rollNo', updateStudent);
// DELETE /api/students/:rollNo
router.delete('/:rollNo', deleteStudent);

module.exports = router;
