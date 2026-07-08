# JnanaVriksha College Management System

A full-stack MERN-based College Management System built for managing students, admins, authentication, dashboards, and college-related operations through a modern web interface.

## Tech Stack

### Frontend

* React.js
* React Router DOM
* CSS
* jsPDF
* jsPDF AutoTable

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* dotenv
* CORS

## Features

* Student registration and login
* Admin login and dashboard
* Student management system
* Role-based authentication
* Secure password hashing
* JWT-based login system
* Responsive frontend UI
* PDF/report generation support
* MongoDB database integration

## Folder Structure

```bash
JnanaVriksha-College-management/
│
├── Backend/
│   ├── server.js
│   ├── package.json
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── ...
│
└── .gitignore
```

## Installation

### 1. Clone the Repository

```bash
git clone https://github.com/karthik2726/JnanaVriksha-College-management.git
cd JnanaVriksha-College-management
```

## Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the `Backend` folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run the backend server:

```bash
npm run dev
```

The backend will run on:

```bash
http://localhost:5000
```

## Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm start
```

The frontend will run on:

```bash
http://localhost:3000
```

## Available Scripts

### Backend

```bash
npm start
```

Runs the backend using Node.js.

```bash
npm run dev
```

Runs the backend using Nodemon.

### Frontend

```bash
npm start
```

Runs the React development server.

```bash
npm run build
```

Creates a production build.

## Project Purpose

This project is designed to simplify college administration by providing a centralized platform for student and admin management. It helps manage user authentication, student data, dashboards, and college-related workflows in a clean and organized way.

## Future Enhancements

* Attendance management
* Marks and result management
* Faculty dashboard
* Fee payment module
* Student profile editing
* Admin analytics dashboard
* Email/SMS notifications
* Deployment on cloud platforms

## Author

**Karthik B**

GitHub: [karthik2726](https://github.com/karthik2726)

## License

This project is open-source and available for learning and development purposes.
