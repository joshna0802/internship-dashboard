import { useState, useEffect } from "react";

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend
} from "recharts";

import "./Dashboard.css";

function Dashboard() {

  // FORM STATES

  const [studentName, setStudentName] =
    useState("");

  const [companyName, setCompanyName] =
    useState("");

  const [status, setStatus] =
    useState("");

  // SEARCH

  const [search, setSearch] =
    useState("");

  // EDIT

  const [editId, setEditId] =
    useState(null);

  // PAGINATION

  const [currentPage, setCurrentPage] =
    useState(1);

  const recordsPerPage = 10;

  // LOCAL STORAGE

  const [applications, setApplications] =
    useState(() => {

      const savedData =
        localStorage.getItem(
          "applications"
        );

      if (savedData) {

        return JSON.parse(savedData);

      }

      else {

        return [];

      }

    });

  // SAVE DATA

  useEffect(() => {

    localStorage.setItem(
      "applications",
      JSON.stringify(applications)
    );

  }, [applications]);

  // ADD APPLICATION

  const handleAddApplication = () => {

    if (
      studentName === "" ||
      companyName === "" ||
      status === ""
    ) {

      alert("Please Fill All Fields");

      return;

    }

    const newApplication = {

      id: Date.now(),

      studentName,

      companyName,

      status

    };

    setApplications([
      ...applications,
      newApplication
    ]);

    setStudentName("");

    setCompanyName("");

    setStatus("");

  };

  // DELETE

  const handleDelete = (id) => {

    const updatedApplications =
      applications.filter(
        (app) => app.id !== id
      );

    setApplications(updatedApplications);

  };

  // EDIT

  const handleEdit = (app) => {

    setStudentName(app.studentName);

    setCompanyName(app.companyName);

    setStatus(app.status);

    setEditId(app.id);

  };

  // UPDATE

  const handleUpdate = () => {

    const updatedApplications =
      applications.map((app) => {

        if (app.id === editId) {

          return {

            ...app,

            studentName,

            companyName,

            status

          };

        }

        return app;

      });

    setApplications(updatedApplications);

    setStudentName("");

    setCompanyName("");

    setStatus("");

    setEditId(null);

  };

  // SEARCH FILTER

  const filteredApplications =
    applications.filter((app) =>

      app.studentName
        .toLowerCase()
        .includes(search.toLowerCase())

      ||

      app.companyName
        .toLowerCase()
        .includes(search.toLowerCase())

    );

  // PAGINATION

  const lastIndex =
    currentPage * recordsPerPage;

  const firstIndex =
    lastIndex - recordsPerPage;

  const currentRecords =
    filteredApplications.slice(
      firstIndex,
      lastIndex
    );

  const totalPages =
    Math.ceil(
      filteredApplications.length /
      recordsPerPage
    );

  // CARD COUNTS

  const totalApplications =
    applications.length;

  const approvedApplications =
    applications.filter(
      (app) =>
        app.status === "Approved"
    ).length;

  const pendingApplications =
    applications.filter(
      (app) =>
        app.status === "Pending"
    ).length;

  const rejectedApplications =
    applications.filter(
      (app) =>
        app.status === "Rejected"
    ).length;

  // CHART DATA

  const chartData = [

    {
      name: "Approved",
      value: approvedApplications
    },

    {
      name: "Pending",
      value: pendingApplications
    },

    {
      name: "Rejected",
      value: rejectedApplications
    }

  ];

  const COLORS = [
    "#2ecc71",
    "#f39c12",
    "#e74c3c"
  ];

  return (

    <div className="dashboard-container">

      <h1>
        Internship Dashboard
      </h1>

      {/* CARDS */}

      <div className="stats-container">

        <div className="card total-card">

          <h2>Total</h2>

          <p>{totalApplications}</p>

        </div>

        <div className="card approved-card">

          <h2>Approved</h2>

          <p>{approvedApplications}</p>

        </div>

        <div className="card pending-card">

          <h2>Pending</h2>

          <p>{pendingApplications}</p>

        </div>

        <div className="card rejected-card">

          <h2>Rejected</h2>

          <p>{rejectedApplications}</p>

        </div>

      </div>

      {/* FORM */}

      <div className="form-container">

        <input
          type="text"
          placeholder="Student Name"
          value={studentName}
          onChange={(e) =>
            setStudentName(
              e.target.value
            )
          }
        />

        <input
          type="text"
          placeholder="Company Name"
          value={companyName}
          onChange={(e) =>
            setCompanyName(
              e.target.value
            )
          }
        />

        <select
          value={status}
          onChange={(e) =>
            setStatus(
              e.target.value
            )
          }
        >

          <option value="">
            Select Status
          </option>

          <option value="Approved">
            Approved
          </option>

          <option value="Pending">
            Pending
          </option>

          <option value="Rejected">
            Rejected
          </option>

        </select>

        {

          editId ? (

            <button
              onClick={handleUpdate}
            >
              Update Application
            </button>

          ) : (

            <button
              onClick={
                handleAddApplication
              }
            >
              Add Application
            </button>

          )

        }

      </div>

      {/* SEARCH */}

      <div className="search-box">

        <input
          type="text"
          placeholder="Search Student or Company"
          value={search}
          onChange={(e) =>
            setSearch(
              e.target.value
            )
          }
        />

      </div>

      {/* CHART */}

      <div className="chart-container">

        <h2>
          Application Analytics
        </h2>

        <PieChart
          width={400}
          height={300}
        >

          <Pie
            data={chartData}
            dataKey="value"
            nameKey="name"
            outerRadius={100}
            label
          >

            {

              chartData.map(
                (entry, index) => (

                  <Cell
                    key={index}
                    fill={
                      COLORS[index]
                    }
                  />

                )
              )

            }

          </Pie>

          <Tooltip />

          <Legend />

        </PieChart>

      </div>

      {/* TABLE */}

      <table>

        <thead>

          <tr>

            <th>Name</th>

            <th>Company</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>

        <tbody>

          {

            currentRecords.map(
              (app) => (

                <tr key={app.id}>

                  <td>
                    {app.studentName}
                  </td>

                  <td>
                    {app.companyName}
                  </td>

                  <td>
                    {app.status}
                  </td>

                  <td>

                    <button
                      className="edit-btn"
                      onClick={() =>
                        handleEdit(app)
                      }
                    >
                      Edit
                    </button>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        handleDelete(
                          app.id
                        )
                      }
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              )
            )

          }

        </tbody>

      </table>

      {/* PAGINATION */}

      <div className="pagination">

        <button

          disabled={
            currentPage === 1
          }

          onClick={() =>
            setCurrentPage(
              currentPage - 1
            )
          }

        >

          Previous

        </button>

        {

          [...Array(totalPages)].map(
            (_, index) => (

              <button

                key={index}

                className={
                  currentPage ===
                  index + 1

                    ? "active-page"

                    : ""
                }

                onClick={() =>
                  setCurrentPage(
                    index + 1
                  )
                }

              >

                {index + 1}

              </button>

            )
          )

        }

        <button

          disabled={
            currentPage ===
            totalPages
          }

          onClick={() =>
            setCurrentPage(
              currentPage + 1
            )
          }

        >

          Next

        </button>

      </div>

    </div>

  );

}

export default Dashboard;