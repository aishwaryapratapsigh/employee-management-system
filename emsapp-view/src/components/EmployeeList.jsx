// EmployeeList.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import EmployeeService from "../service/EmployeeService";
import "./EmployeeList.css";
import { motion } from "framer-motion";
import { CheckCircle, XCircle, PlusCircle, Edit, Trash2 } from "lucide-react";

const EmployeeList = () => {
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState([]);
  const [toast, setToast] = useState({ show: false, message: "", type: "" });
  const navigate = useNavigate();

  // ✅ Fetch Employees
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await EmployeeService.getEmployees();
        setEmployees(response.data);
      } catch (error) {
        console.log("Error fetching employees:", error);
      }
      setLoading(false);
    };
    fetchData();
  }, []);

  // ✅ Toast Handler
  const showToast = (message, type = "success") => {
    setToast({ show: true, message, type });
    setTimeout(() => setToast({ show: false, message: "", type: "" }), 2000);
  };

  // ✅ Delete Employee
  const deleteEmployee = (e, id) => {
    e.preventDefault();
    if (window.confirm("Are you sure you want to delete this employee?")) {
      EmployeeService.deleteEmployeeById(id)
        .then(() => {
          setEmployees((prev) =>
            prev.filter((employee) => employee.id !== id)
          );
          showToast("Employee deleted successfully!", "success");
        })
        .catch((error) => {
          console.log("Error deleting employee:", error);
          showToast("Failed to delete employee!", "error");
        });
    }
  };

  // ✅ Edit Employee
  const editEmployee = (e, id) => {
    e.preventDefault();
    navigate(`/editEmployee/${id}`);
  };

  return (
    <div className="container">
      {/* ✅ Toast Notification */}
      {toast.show && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className={`toast-message ${
            toast.type === "success" ? "toast-success" : "toast-error"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle size={18} className="me-2" />
          ) : (
            <XCircle size={18} className="me-2" />
          )}
          {toast.message}
        </motion.div>
      )}

      <div className="m-5">
        {/* ✅ Add Employee Button */}
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="btn btn-primary mb-3 d-flex align-items-center gap-2"
          onClick={() => navigate("/addEmployee")}
        >
          <PlusCircle size={18} /> Add Employee
        </motion.button>

        {/* ✅ Employee Table Card */}
        <div className="card shadow-lg rounded-4 overflow-hidden border-0">
          <div className="card-body">
            <div className="table-responsive">
              <table className="table table-hover align-middle">
                <thead className="table-dark">
                  <tr>
                    <th>Name</th>
                    <th>Phone</th>
                    <th>Email</th>
                    <th className="text-center">Action</th>
                  </tr>
                </thead>

                {/* ✅ Skeleton Loader */}
                {loading ? (
                  <tbody>
                    {[1, 2, 3].map((n) => (
                      <tr key={n}>
                        <td colSpan="4" className="text-center">
                          <motion.div
                            className="skeleton-loader"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{
                              duration: 0.6,
                              repeat: Infinity,
                              repeatType: "reverse",
                            }}
                          >
                            Loading employees...
                          </motion.div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                ) : employees.length === 0 ? (
                  // ✅ No Employees Found Animation
                  <tbody>
                    <tr>
                      <td colSpan="4" className="text-center py-4">
                        <motion.div
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ duration: 0.5 }}
                          className="text-muted"
                        >
                          🚫 No Employees Found
                        </motion.div>
                      </td>
                    </tr>
                  </tbody>
                ) : (
                  <tbody>
                    {employees.map((employee) => (
                      <motion.tr
                        key={employee.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3 }}
                        whileHover={{ scale: 1.01, backgroundColor: "#f8f9fa" }}
                      >
                        <td>{employee.name}</td>
                        <td>{employee.phone}</td>
                        <td>{employee.email}</td>
                        <td className="text-center">
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            className="btn btn-success btn-sm m-1 d-flex align-items-center gap-1"
                            onClick={(e) => editEmployee(e, employee.id)}
                          >
                            <Edit size={16} /> Edit
                          </motion.button>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            className="btn btn-danger btn-sm m-1 d-flex align-items-center gap-1"
                            onClick={(e) => deleteEmployee(e, employee.id)}
                          >
                            <Trash2 size={16} /> Delete
                          </motion.button>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                )}
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmployeeList;





