import React, { useState, useEffect } from 'react';
import './Dashboard.css';
import Footer from '../components/Footer';

function Dashboard() {
  const [animatedStats, setAnimatedStats] = useState({
    students: 0,
    faculty: 0,
    placement: 0,
    package: 0
  });
  
  const [animatedDepts, setAnimatedDepts] = useState([]);
  
  const departments = [
    { label: 'CSE', count: 180, height: 180, color: 'linear-gradient(#00c58e, #0fbf7a)' },
    { label: 'ECE', count: 120, height: 120, color: 'linear-gradient(#3fc5ff, #28a7f0)' },
    { label: 'Mechanical', count: 120, height: 120, color: 'linear-gradient(#ffa65c, #ff8a3b)' },
    { label: 'Civil', count: 100, height: 100, color: 'linear-gradient(#ff78b9, #ff63a8)' },
    { label: 'EEE', count: 120, height: 120, color: 'linear-gradient(#b88bff, #9e6cff)' },
    { label: 'Chemical', count: 80, height: 80, color: 'linear-gradient(#55e08d, #2fcf64)' },
    { label: 'IT', count: 120, height: 120, color: 'linear-gradient(#6fb4ff, #3aa0ff)' },
    { label: 'Industrial', count: 80, height: 80, color: 'linear-gradient(#cda2ff, #b889ff)' },
    { label: 'Aeronautical', count: 60, height: 60, color: 'linear-gradient(#ff6f6f, #ff5252)' },
  ];

  // Animate numbers on mount
  useEffect(() => {
    const targets = {
      students: 1250,
      faculty: 145,
      placement: 95,
      package: 6.5
    };

    const duration = 2000; // 2 seconds
    const steps = 60;
    const interval = duration / steps;

    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const progress = currentStep / steps;

      setAnimatedStats({
        students: Math.floor(targets.students * progress),
        faculty: Math.floor(targets.faculty * progress),
        placement: Math.floor(targets.placement * progress),
        package: (targets.package * progress).toFixed(1)
      });

      if (currentStep >= steps) {
        setAnimatedStats(targets);
        clearInterval(timer);
      }
    }, interval);

    // Animate department bars
    const deptTimer = setTimeout(() => {
      setAnimatedDepts(departments.map(dept => ({ ...dept, animatedHeight: 0 })));
      
      let deptStep = 0;
      const deptInterval = setInterval(() => {
        deptStep++;
        const deptProgress = deptStep / steps;
        
        setAnimatedDepts(departments.map(dept => ({
          ...dept,
          animatedHeight: dept.height * deptProgress
        })));

        if (deptStep >= steps) {
          setAnimatedDepts(departments.map(dept => ({
            ...dept,
            animatedHeight: dept.height
          })));
          clearInterval(deptInterval);
        }
      }, interval);
    }, 500);

    return () => {
      clearInterval(timer);
      clearTimeout(deptTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-overlay">
        <div className="dashboard-main public">
          <div className="college-hero">
            <h1>College Dashboard</h1>
            <p className="sub">Analytics &amp; Statistics Overview</p>
          </div>

          <div className="stats-hero">
            <div className="stat-hero-card">
              <h4>Total Students</h4>
              <div className="stat-hero-value animated-number">{animatedStats.students}</div>
              <p>Enrolled</p>
            </div>
            <div className="stat-hero-card">
              <h4>Faculty Members</h4>
              <div className="stat-hero-value animated-number">{animatedStats.faculty}</div>
              <p>Instructors</p>
            </div>
            <div className="stat-hero-card">
              <h4>Placement Rate</h4>
              <div className="stat-hero-value animated-number">{animatedStats.placement}%</div>
              <p>Graduates Placed</p>
            </div>
            <div className="stat-hero-card">
              <h4>Avg Package</h4>
              <div className="stat-hero-value animated-number">
                {animatedStats.package} <span style={{ fontSize: '12px', opacity: 0.9 }}>LPA</span>
              </div>
              <p>Salary</p>
            </div>
          </div>

          <div className="department-enrollment">
            <h3>Department-wise Enrollment</h3>
            <div className="dept-bars">
              {(animatedDepts.length > 0 ? animatedDepts : departments).map((dept, index) => (
                <div key={index} className="dept">
                  <div
                    className="bar animated-bar"
                    style={{ 
                      height: animatedDepts.length > 0 ? dept.animatedHeight : 0,
                      background: dept.color,
                      transition: 'height 0.1s ease-out'
                    }}
                  ></div>
                  <div className="label">{dept.label}</div>
                  <div className="count">{dept.count}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="top-performers-card">
            <h3>Top Performers - Current Semester</h3>
            <div className="top-table">
              <table>
                <thead>
                  <tr>
                    <th>Rank</th>
                    <th>Student Name</th>
                    <th>Department</th>
                    <th>CGPA</th>
                    <th>Semester GPA</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>#1</td>
                    <td>Aisha Patel</td>
                    <td>Computer Science</td>
                    <td>9.2/10</td>
                    <td>9.5/10</td>
                    <td><span className="badge good">Excellent</span></td>
                  </tr>
                  <tr>
                    <td>#2</td>
                    <td>Rohan Kumar</td>
                    <td>Electronics &amp; Comm</td>
                    <td>8.9/10</td>
                    <td>9.1/10</td>
                    <td><span className="badge good">Excellent</span></td>
                  </tr>
                  <tr>
                    <td>#3</td>
                    <td>Priya Sharma</td>
                    <td>Mechanical Eng</td>
                    <td>8.7/10</td>
                    <td>8.8/10</td>
                    <td><span className="badge ok">Very Good</span></td>
                  </tr>
                  <tr>
                    <td>#4</td>
                    <td>Vikram Singh</td>
                    <td>Civil Engineering</td>
                    <td>8.5/10</td>
                    <td>8.6/10</td>
                    <td><span className="badge ok">Very Good</span></td>
                  </tr>
                  <tr>
                    <td>#5</td>
                    <td>Neha Gupta</td>
                    <td>Information Tech</td>
                    <td>8.4/10</td>
                    <td>8.5/10</td>
                    <td><span className="badge ok">Very Good</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default Dashboard;
