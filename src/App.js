import React, { useState } from "react";
import StudentTable from "./components/StudentTable";
import AddStudentModal from "./components/AddStudentModal";
import Sidebar from "./components/Sidebar";
import studentsData from "./data/students";
import "./App.css";

function App() {

  const [students, setStudents] = useState(studentsData);
  const [editStudent, setEditStudent] = useState(null);
  const [search, setSearch] = useState("");
  const [showSidebar, setShowSidebar] = useState(false);

  const addStudent = (student) => {
    setStudents([...students, { ...student, id: Date.now() }]);
  };

  const updateStudent = (updatedStudent) => {
    setStudents(
      students.map((s) =>
        s.id === updatedStudent.id ? updatedStudent : s
      )
    );
    setEditStudent(null);
  };

  const deleteStudent = (id) => {
    if (window.confirm("Delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div style={{ display: "flex" }}>

      <Sidebar showSidebar={showSidebar} />

      <div style={{ flex: 1, marginLeft: "220px" }}>

        {/* Mobile Menu Button */}
        <div className="p-3 d-md-none">
          <button
            className="btn btn-outline-primary"
            onClick={() => setShowSidebar(!showSidebar)}
          >
            ☰ Menu
          </button>
        </div>

        <div className="container mt-3">

          <div className="card shadow p-4">

            <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-3">

              <h3 style={{ fontWeight: "600" }}>
                Students
                <span style={{ color: "#888", fontSize: "16px", marginLeft: "6px" }}>
                  ({students.length})
                </span>
              </h3>

              <input
                type="text"
                placeholder="Search here..."
                className="form-control"
                style={{
                  maxWidth: "260px",
                  borderRadius: "20px",
                  padding: "8px 15px"
                }}
                onChange={(e) => setSearch(e.target.value)}
              />

              <div className="d-flex gap-2">

                <button
                  className="btn btn-success"
                  onClick={() => window.downloadExcel()}
                >
                  Download
                </button>

                <button
                  className="btn btn-primary"
                  data-bs-toggle="modal"
                  data-bs-target="#addStudentModal"
                  onClick={() => setEditStudent(null)}
                >
                  + Add Student
                </button>

              </div>

            </div>

            <StudentTable
              students={filteredStudents}
              deleteStudent={deleteStudent}
              setEditStudent={setEditStudent}
            />

            <AddStudentModal
              addStudent={addStudent}
              updateStudent={updateStudent}
              editStudent={editStudent}
            />

          </div>

        </div>

      </div>

    </div>
  );
}

export default App;