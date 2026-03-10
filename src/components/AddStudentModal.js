import React, { useState, useEffect } from "react";

function AddStudentModal({ addStudent, updateStudent, editStudent }) {

  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: ""
  });

  // Autofill form when Edit is clicked
  useEffect(() => {
    if (editStudent) {
      setStudent({
        id: editStudent.id,
        name: editStudent.name,
        email: editStudent.email,
        age: editStudent.age
      });
    } else {
      setStudent({
        name: "",
        email: "",
        age: ""
      });
    }
  }, [editStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = () => {

    if (!student.name || !student.email || !student.age) {
      alert("All fields required");
      return;
    }

    const emailRegex = /\S+@\S+\.\S+/;

    if (!emailRegex.test(student.email)) {
      alert("Invalid email");
      return;
    }

    if (editStudent) {
      updateStudent(student);
    } else {
      addStudent(student);
    }

    // Reset form after submit
    setStudent({
      name: "",
      email: "",
      age: ""
    });
  };

  return (
    <div className="modal fade" id="addStudentModal">

      <div className="modal-dialog">

        <div className="modal-content">

          <div className="modal-header">
            <h5>{editStudent ? "Edit Student" : "Add Student"}</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">

            <input
              className="form-control mb-3"
              placeholder="Name"
              name="name"
              value={student.name}
              onChange={handleChange}
            />

            <input
              className="form-control mb-3"
              placeholder="Email"
              name="email"
              value={student.email}
              onChange={handleChange}
            />

            <input
              className="form-control"
              placeholder="Age"
              name="age"
              value={student.age}
              onChange={handleChange}
            />

          </div>

          <div className="modal-footer">

            <button
              className="btn btn-secondary"
              data-bs-dismiss="modal"
            >
              Cancel
            </button>

            <button
              className="btn btn-primary"
              onClick={handleSubmit}
              data-bs-dismiss="modal"
            >
              {editStudent ? "Update Student" : "Add Student"}
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}

export default AddStudentModal;