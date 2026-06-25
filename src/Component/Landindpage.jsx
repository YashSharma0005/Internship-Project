import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import { DataGrid } from "@mui/x-data-grid";

function Home() {
  const navigate = useNavigate();

  const [employees, setEmployees] = useState([]);
  const [showModal, setShowModal] = useState(false);

  const [employee, setEmployee] = useState({
    name: "",
    email: "",
    contact: "",
    address: "",
    department: "",
  });

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const response = await fetch("http://localhost:8080/employees");
      const data = await response.json();
      setEmployees(data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value,
    });
  };

  // Save Employee
  const saveEmployee = async () => {
    try {
      const response = await fetch(
        "http://localhost:8080/createEmp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(employee),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Employee Added Successfully");

        fetchEmployees();

        setEmployee({
          name: "",
          email: "",
          contact: "",
          address: "",
          department: "",
        });

        setShowModal(false);
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to save employee");
    }
  };

  // Delete Employee
  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this employee?"
    );

    if (!confirmDelete) return;

    try {
      const response = await fetch(
        `http://localhost:8080/employees/${id}`,
        {
          method: "DELETE",
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(data.message);
        fetchEmployees();
      } else {
        alert(data.message);
      }
    } catch (error) {
      console.error(error);
      alert("Unable to delete employee");
    }
  };

  // Logout
  const handleLogout = () => {
    navigate("/");
  };

  const columns = [
    {
      field: "name",
      headerName: "Name",
      width: 180,
    },
    {
      field: "email",
      headerName: "Email",
      width: 220,
    },
    {
      field: "contact",
      headerName: "Contact",
      width: 150,
    },
    {
      field: "address",
      headerName: "Address",
      width: 200,
    },
    {
      field: "department",
      headerName: "Department",
      width: 180,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <button
          onClick={() => deleteEmployee(params.row._id)}
          style={{
            backgroundColor: "red",
            color: "white",
            border: "none",
            padding: "6px 12px",
            borderRadius: "5px",
            cursor: "pointer",
          }}
        >
          Delete
        </button>
      ),
    },
  ];

  return (
    <div style={{ padding: "20px" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "20px",
        }}
      >
        <h2>Employee Dashboard</h2>

        <div style={{ display: "flex", gap: "10px" }}>
          <button
            onClick={() => setShowModal(true)}
            style={{
              padding: "10px 20px",
              backgroundColor: "#1976d2",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Add Employee
          </button>

          <button
            onClick={handleLogout}
            style={{
              padding: "10px 20px",
              backgroundColor: "#dc3545",
              color: "white",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Data Grid */}
      <Box sx={{ height: 500, width: "100%" }}>
        <DataGrid
          rows={employees}
          columns={columns}
          getRowId={(row) => row._id}
          pageSizeOptions={[5, 10]}
          checkboxSelection
        />
      </Box>

      {/* Add Employee Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <div
            style={{
              backgroundColor: "white",
              padding: "20px",
              borderRadius: "10px",
              width: "400px",
            }}
          >
            <h2>Add Employee</h2>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={employee.name}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
              }}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={employee.email}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
              }}
            />

            <input
              type="text"
              name="contact"
              placeholder="Contact Number"
              value={employee.contact}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
              }}
            />

            <input
              type="text"
              name="address"
              placeholder="Address"
              value={employee.address}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
              }}
            />

            <input
              type="text"
              name="department"
              placeholder="Department"
              value={employee.department}
              onChange={handleChange}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
              }}
            />

            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                marginTop: "10px",
              }}
            >
              <button
                onClick={saveEmployee}
                style={{
                  padding: "10px 20px",
                }}
              >
                Save
              </button>

              <button
                onClick={() => setShowModal(false)}
                style={{
                  padding: "10px 20px",
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;