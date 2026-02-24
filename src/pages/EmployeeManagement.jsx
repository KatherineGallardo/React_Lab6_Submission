import React, { useState } from "react";
import "../App.css";

const EmployeeManagement = () => {

  // starting data (later: replace this with DB fetch)
  const [employees, setEmployees] = useState([
    { id: 1, firstName: "John", lastName: "Doe", email: "johndoe@example.com", birthdate: "1980-08-06" },
    { id: 2, firstName: "Jane", lastName: "Smith", email: "janesmith@example.com", birthdate: "2021-01-01" },
  ]);

  // form state (used for both Add + Edit)
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    birthdate: "",
  });

  // track whether we are editing an existing employee
  const [editingId, setEditingId] = useState(null);

  // keep inputs controlled
  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // reset the form and exit edit mode
  const resetForm = () => {
    setForm({ firstName: "", lastName: "", email: "", birthdate: "" });
    setEditingId(null);
  };

  // CREATE or UPDATE depending on editingId
  const handleSubmit = (e) => {
    e.preventDefault();

    // simple validation (keep it light for now)
    if (!form.firstName || !form.lastName || !form.email || !form.birthdate) {
      alert("Please fill out all fields.");
      return;
    }

    if (editingId === null) {
      // CREATE
      const newEmployee = {
        id: Date.now(), // fine for now; DB will replace later
        ...form,
      };

      setEmployees((prev) => [...prev, newEmployee]);
      resetForm();
      return;
    }

    // UPDATE
    setEmployees((prev) =>
      prev.map((emp) => (emp.id === editingId ? { ...emp, ...form } : emp))
    );
    resetForm();
  };

  // put a row into edit mode (pre-fill the form)
  const handleEdit = (employee) => {
    setEditingId(employee.id);
    setForm({
      firstName: employee.firstName,
      lastName: employee.lastName,
      email: employee.email,
      birthdate: employee.birthdate,
    });
  };

  // DELETE
  const handleDelete = (id) => {
    const confirmed = window.confirm("Delete this employee?");
    if (!confirmed) return;

    setEmployees((prev) => prev.filter((emp) => emp.id !== id));

    // if we delete the one we were editing, reset
    if (editingId === id) resetForm();
  };

  return (
    <main className="main-containers">
      <h1 className="page-title">Employee Management</h1>

      {/* READ: Employee List */}
      <section className="main-containers">
        <h2>Employee List</h2>

        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>First Name</th>
                <th>Last Name</th>
                <th>Email</th>
                <th>Birthdate</th>
                <th className="actions-col">Actions</th>
              </tr>
            </thead>

            <tbody>
              {employees.length === 0 ? (
                <tr>
                  <td colSpan="5" className="empty-state">
                    No employees yet. Add one below.
                  </td>
                </tr>
              ) : (
                employees.map((emp) => (
                  <tr key={emp.id}>
                    <td>{emp.firstName}</td>
                    <td>{emp.lastName}</td>
                    <td>{emp.email}</td>
                    <td>{emp.birthdate}</td>
                    <td>
                      <div className="actions">
                        <button
                          type="button"
                          className="btn btn-secondary"
                          onClick={() => handleEdit(emp)}
                        >
                          Edit
                        </button>

                        <button
                          type="button"
                          className="btn btn-danger"
                          onClick={() => handleDelete(emp.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* CREATE / UPDATE: Form */}
      <section className="main-containers">
        <h2>{editingId === null ? "Add New Employee" : "Edit Employee"}</h2>

        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field">
            <label htmlFor="firstName">First Name</label>
            <input
              className="input"
              type="text"
              id="firstName"
              name="firstName"
              value={form.firstName}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="lastName">Last Name</label>
            <input
              className="input"
              type="text"
              id="lastName"
              name="lastName"
              value={form.lastName}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="email">Email</label>
            <input
              className="input"
              type="email"
              id="email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </div>

          <div className="field">
            <label htmlFor="birthdate">Birthdate</label>
            <input
              className="input"
              type="date"
              id="birthdate"
              name="birthdate"
              value={form.birthdate}
              onChange={handleChange}
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {editingId === null ? "Add Employee" : "Save Changes"}
            </button>

            {editingId !== null && (
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            )}

            <button type="button" className="btn btn-ghost" onClick={resetForm}>
              Clear
            </button>
          </div>
        </form>
      </section>
    </main>
  );
};

export default EmployeeManagement;