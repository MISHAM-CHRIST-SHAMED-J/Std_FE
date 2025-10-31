import React from "react";
import { Outlet, useNavigate } from "react-router-dom";
import "../../index.css";

function Homepage() {
  const navigate = useNavigate();
  return (
    <div className="main">
      <div className="home">
        <div className="header">Employee Dashboard</div>
        <div className="add">
          <button onClick={() => navigate("/add_employee")}>
            Add Employee
          </button>
        </div>
      </div>
      <Outlet />
    </div>
  );
}

export default Homepage;
