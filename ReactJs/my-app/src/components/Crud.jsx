import React, { useState } from "react";

function Crud() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);

  // CREATE
  const addStudent = () => {
    if (!name) return;

    if (editId !== null) {
      // UPDATE
      const updated = students.map((student) =>
        student.id === editId ? { ...student, name } : student
      );
      setStudents(updated);
      setEditId(null);
    } else {
      const newStudent = {
        id: Date.now(),
        name: name
      };
      setStudents([...students, newStudent]);
    }

    setName("");
  };

  // DELETE
  const deleteStudent = (id) => {
    const filtered = students.filter((student) => student.id !== id);
    setStudents(filtered);
  };

  // EDIT
  const editStudent = (student) => {
    setName(student.name);
    setEditId(student.id);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Student CRUD App</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button onClick={addStudent}>
        {editId !== null ? "Update" : "Add"}
      </button>

      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name}
            <button onClick={() => editStudent(student)}>Edit</button>
            <button onClick={() => deleteStudent(student.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Crud;