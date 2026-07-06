import React, { useState, useRef, useEffect } from 'react';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { useNavigate } from 'react-router-dom';
import './AdminPortal.css';

function AdminPortal() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    rollNo: '',
    email: '',
    password: '',
    department: '',
    semester: '',
    cgpa: '',
    attendancePercent: '',
    marksText: ''
  });

  const [students, setStudents] = useState([]);
  const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

  // load students from backend
  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await fetch(`${API_BASE}/api/students`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setStudents(data);
      } catch (err) {
        console.warn('Could not fetch students, using local state', err);
      }
    };
    fetchStudents();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  // helper: parse marks string "Math:88,DS:82" -> [{subject, score}, ...]
  const parseMarks = (text) => {
    if (!text) return [];
    return text.split(',').map(part => {
      const [sub, sc] = part.split(':').map(s => s && s.trim());
      return { subject: sub || 'Subject', score: sc ? parseFloat(sc) : 0 };
    });
  };

  const marksToString = (marks) => {
    if (!marks || !marks.length) return '';
    return marks.map(m => `${m.subject}:${m.score}`).join(',');
  };
  const [isEditing, setIsEditing] = useState(false);
  const [editingRoll, setEditingRoll] = useState(null);

  // Refs and action handlers (moved to component scope to satisfy Hook rules)
  const formRef = useRef(null);
  const marksRef = useRef(null);
  const listRef = useRef(null);

  const goToStudentManagement = () => {
    listRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const goToUploadMarks = () => {
    if (marksRef.current) {
      marksRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
      marksRef.current.focus();
    } else {
      alert('Marks input not found on the page.');
    }
  };

  const goToUpdateAttendance = () => {
    if (formRef.current) {
      formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  
    const newStudent = {
      rollNo: formData.rollNo,
      name: formData.name,
      email: formData.email,
      department: formData.department,
      semester: parseInt(formData.semester) || 0,
      cgpa: parseFloat(formData.cgpa) || 0,
      attendance: (formData.attendancePercent || '') + '%',
      marks: parseMarks(formData.marksText)
    };
    // send to backend if available
    (async () => {
      try {
        if (isEditing && editingRoll) {
          const res = await fetch(`${API_BASE}/api/students/${encodeURIComponent(editingRoll)}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newStudent)
          });
          
          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Update failed');
          }
          
          const updated = await res.json();
          setStudents(prev => prev.map(s => (s.rollNo === editingRoll ? updated : s)));
          setIsEditing(false);
          setEditingRoll(null);
          alert('Student updated successfully!');
        } else {
          const res = await fetch(`${API_BASE}/api/students`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newStudent)
          });
          
          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Create failed');
          }
          
          const created = await res.json();
          setStudents(prev => [created, ...prev]);
          alert('Student registered successfully!');
        }
      } catch (err) {
        // Show actual error message
        console.error('API Error:', err);
        alert(`Error: ${err.message}. Please check console for details.`);
      }
    })();

    // Reset form
    setFormData({
      name: '',
      rollNo: '',
      email: '',
      password: '',
      department: '',
      semester: '',
      cgpa: '',
      attendancePercent: '',
      marksText: ''
    });
  };

  const handleEdit = (rollNo) => {
    const student = students.find(s => s.rollNo === rollNo);
    if (!student) return alert('Student not found');
    setFormData({
      name: student.name || '',
      rollNo: student.rollNo || '',
      email: student.email || '',
      password: '',
      department: student.department || '',
      semester: student.semester || '',
      cgpa: student.cgpa || '',
      attendancePercent: student.attendance ? String(parseFloat(student.attendance)) : '',
      marksText: ''
    });
    setIsEditing(true);
    setEditingRoll(student.rollNo);
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleDelete = (rollNo) => {
    if (window.confirm(`Are you sure you want to delete student ${rollNo}?`)) {
      (async () => {
        try {
          const res = await fetch(`${API_BASE}/api/students/${encodeURIComponent(rollNo)}`, { method: 'DELETE' });
          
          if (!res.ok) {
            const errorData = await res.json();
            throw new Error(errorData.message || 'Delete failed');
          }
          
          setStudents(prev => prev.filter(student => student.rollNo !== rollNo));
          alert('Student deleted successfully!');
        } catch (err) {
          console.error('Delete Error:', err);
          alert(`Error: ${err.message}`);
        }
      })();
    }
  };

  const handleDownloadPDF = (rollNo) => {
    const student = students.find(s => s.rollNo === rollNo);
    if (!student) return alert('Student not found');

    // Create a marksheet-style PDF using jsPDF + autotable
    const doc = new jsPDF({ unit: 'pt', format: 'a4' });
    const pageWidth = doc.internal.pageSize.getWidth();

    // Header
    doc.setFontSize(18);
    doc.setFont(undefined, 'bold');
    doc.text('JnanaVriksha College of Engineering', pageWidth / 2, 60, { align: 'center' });
    doc.setFontSize(12);
    doc.setFont(undefined, 'normal');
    doc.text('Official Marksheet', pageWidth / 2, 80, { align: 'center' });

    // Student details
    const detailsY = 110;
    doc.setFontSize(11);
    doc.text(`Name: ${student.name}`, 40, detailsY);
    doc.text(`Roll No: ${student.rollNo}`, 300, detailsY);
    doc.text(`Department: ${student.department}`, 40, detailsY + 18);
    doc.text(`Semester: ${student.semester}`, 300, detailsY + 18);
    doc.text(`CGPA: ${student.cgpa}`, 40, detailsY + 36);
    doc.text(`Attendance: ${student.attendance}`, 300, detailsY + 36);

    // Marks table
    const marks = student.marks && student.marks.length ? student.marks : [{ subject: 'N/A', score: 0 }];
    const rows = marks.map(m => [m.subject, String(m.score)]);
    doc.autoTable({
      head: [['Subject', 'Marks']],
      body: rows,
      startY: detailsY + 60,
      styles: { halign: 'center' },
      headStyles: { fillColor: [110, 65, 255], textColor: 255 }
    });

    // Totals and remarks
    const finalY = doc.lastAutoTable.finalY || (detailsY + 60 + rows.length * 20 + 20);
    const total = marks.reduce((s, m) => s + (parseFloat(m.score) || 0), 0);
    const maxTotal = marks.length * 100;
    const percent = (total / maxTotal) * 100 || 0;

    doc.text(`Total: ${total} / ${maxTotal}`, 40, finalY + 30);
    doc.text(`Percentage: ${percent.toFixed(2)}%`, 200, finalY + 30);

    doc.text('Signature', pageWidth - 150, finalY + 80);

    // Save PDF
    doc.save(`${student.rollNo}-marksheet.pdf`);
  };

  return (
    <div className="App">
      <div className="admin-container">
        <div className="admin-hero">
          <div>
            <h2>Admin Portal</h2>
            <p>Manage students, marks, and attendance</p>
          </div>
          <div className="admin-actions">
            <button onClick={goToStudentManagement}>Student Management</button>
            <button onClick={goToUploadMarks}>Upload Marks</button>
            <button onClick={goToUpdateAttendance}>Update Attendance</button>
          </div>
        </div>

        <div className="admin-form-centered" ref={formRef}>
          <div className="admin-form card">
            <h3 style={{ marginTop: 0 }}>Create New Student</h3>
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col">
                  <label htmlFor="name">Name</label>
                  <input
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col">
                  <label htmlFor="rollNo">Roll No</label>
                  <input
                    id="rollNo"
                    name="rollNo"
                    required
                    placeholder="e.g., CSE-2025-001"
                    value={formData.rollNo}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="row">
                <div className="col">
                  <label htmlFor="email">Email</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col">
                  <label htmlFor="password">Create Password</label>
                  <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                    <input
                      id="password"
                      name="password"
                      placeholder="Min 8 chars"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleInputChange}
                      style={{ flex: '1 1 0%' }}
                    />
                    <button
                      type="button"
                      className="password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      style={{ padding: '6px 10px' }}
                    >
                      {showPassword ? 'Hide' : 'Show'}
                    </button>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col">
                  <label htmlFor="department">Department</label>
                  <select
                    id="department"
                    name="department"
                    value={formData.department}
                    onChange={handleInputChange}
                  >
                    <option value="">Select Department</option>
                    <option value="CSE">CSE</option>
                    <option value="ECE">ECE</option>
                    <option value="ME">ME</option>
                  </select>
                </div>
                <div className="col">
                  <label htmlFor="semester">Semester</label>
                  <input
                    id="semester"
                    name="semester"
                    type="number"
                    value={formData.semester}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <div className="row">
                <div className="col">
                  <label htmlFor="cgpa">CGPA</label>
                  <input
                    id="cgpa"
                    name="cgpa"
                    type="number"
                    step="0.01"
                    value={formData.cgpa}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="col">
                  <label htmlFor="attendancePercent">Attendance %</label>
                  <input
                    id="attendancePercent"
                    name="attendancePercent"
                    type="number"
                    value={formData.attendancePercent}
                    onChange={handleInputChange}
                  />
                </div>
              </div>

              <label htmlFor="marksText">Marks (subject:score comma separated)</label>
              <input
                id="marksText"
                name="marksText"
                ref={marksRef}
                placeholder="Math:88,DS:82"
                value={formData.marksText}
                onChange={handleInputChange}
              />

              <div className="form-actions">
                <button type="submit">Create Student ID</button>
              </div>
            </form>
          </div>
        </div>

        <div className="admin-list card" ref={listRef}>
          <h3>All Students</h3>
          <table>
            <thead>
              <tr>
                <th>Roll No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Department</th>
                <th>Semester</th>
                <th>CGPA</th>
                <th>Attendance</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id || student.rollNo}>
                  <td>{student.rollNo}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.department}</td>
                  <td>{student.semester}</td>
                  <td>{student.cgpa}</td>
                  <td>{student.attendance}</td>
                  <td className="action-td">
                    <div className="action-buttons">
                      <button
                        className="btn edit"
                        onClick={() => handleEdit(student.rollNo)}
                      >
                        Edit
                      </button>
                      <button
                        className="btn delete"
                        onClick={() => handleDelete(student.rollNo)}
                      >
                        Delete
                      </button>
                      <button
                        className="btn download"
                        onClick={() => handleDownloadPDF(student.rollNo)}
                      >
                        Download PDF
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default AdminPortal;
