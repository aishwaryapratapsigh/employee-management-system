// src/components/About.jsx
import React from "react";
import { FaUsers, FaRocket, FaLaptopCode, FaRegSmile } from "react-icons/fa";

const About = () => {
  return (
    <div
      className="min-vh-100 d-flex flex-column justify-content-center align-items-center text-white"
      style={{
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        padding: "50px 20px",
      }}
    >
      {/* Animated Heading */}
      <h1
        className="mb-4 text-center"
        style={{ fontSize: "3rem", fontWeight: "bold", animation: "fadeInDown 1.2s ease" }}
      >
        🚀 About Our EMS
      </h1>

      <p className="text-center mb-5" style={{ maxWidth: "700px", fontSize: "1.2rem" }}>
        Our <strong>Employee Management System</strong> helps organizations streamline employee data,
        manage tasks, and improve productivity with modern technology. Designed to be simple, secure,
        and scalable for all businesses.
      </p>

      {/* Features Section */}
      <div className="row text-dark w-100" style={{ maxWidth: "1000px" }}>
        <div className="col-md-3 mb-4">
          <div className="card shadow-lg border-0 h-100 text-center p-3 rounded-4">
            <FaUsers size={40} className="text-primary mb-3" />
            <h5>Team Management</h5>
            <p>Manage employees, roles, and departments efficiently.</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card shadow-lg border-0 h-100 text-center p-3 rounded-4">
            <FaLaptopCode size={40} className="text-success mb-3" />
            <h5>Smart Dashboard</h5>
            <p>Track performance and analytics in real-time.</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card shadow-lg border-0 h-100 text-center p-3 rounded-4">
            <FaRocket size={40} className="text-danger mb-3" />
            <h5>Faster Operations</h5>
            <p>Automate repetitive tasks and boost productivity.</p>
          </div>
        </div>
        <div className="col-md-3 mb-4">
          <div className="card shadow-lg border-0 h-100 text-center p-3 rounded-4">
            <FaRegSmile size={40} className="text-warning mb-3" />
            <h5>User Friendly</h5>
            <p>Clean UI and smooth navigation for ease of use.</p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-5 text-center text-light">
        <p>© {new Date().getFullYear()} Employee Management System | #MadeWith❤️ by Aishwarya</p>
      </footer>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeInDown {
            from { opacity: 0; transform: translateY(-30px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}
      </style>
    </div>
  );
};

export default About;

