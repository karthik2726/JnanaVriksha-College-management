const mongoose = require('mongoose');

const markSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  score: { type: Number, required: true }
});

const studentSchema = new mongoose.Schema({
  rollNo: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String },
  department: { type: String },
  semester: { type: Number },
  cgpa: { type: Number },
  attendance: { type: String },
  marks: [markSchema],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Student', studentSchema);
