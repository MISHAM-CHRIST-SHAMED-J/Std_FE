import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BASE_URL } from "../../Helper";

function Addemployee() {
  const navigate = useNavigate();
  const location = useLocation();
  const receivedData = location?.state;
  const [form, setForm] = useState({
    name: "",
    salary: 0,
    role: "",
    email: "",
  });
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState(false);

  const addEmployee = async (e: any) => {
    e.preventDefault();
    try {
      setLoading(true);
      await axios.post(`${BASE_URL}/addEmployee`, form);
      navigate("/");
    } catch (error: any) {
      setErr(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const editEmployee = async (id: string) => {
    try {
      setLoading(true);
      await axios.patch(`${BASE_URL}/updateEmployee?id=${id}`, form);
      navigate("/");
    } catch (error: any) {
      setErr(error?.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: any) => {
    if (receivedData) {
      await editEmployee(receivedData?._id);
    } else {
      await addEmployee(e);
    }
  };

  useEffect(() => {
    if (receivedData) {
      let old = {
        name: receivedData?.name,
        email: receivedData?.email,
        role: receivedData?.role,
        salary: receivedData?.salary,
      };
      setForm(old);
    }
  }, []);

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: "100%",
        height: "80vh",
        flexDirection: "column",
      }}
    >
      <form onSubmit={handleSubmit}>
        <div
          style={{
            border: "1px solid blue",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>{receivedData ? "Edit" : "Add"} Employee Form</h3>
          <div style={{ marginBottom: "10px" }}>
            <label>Name</label> <br />
            <input
              value={form?.name}
              style={{ padding: "5px 10px" }}
              type="text"
              required
              onChange={(e) => {
                let { value } = e.target;
                setForm({ ...form, name: value });
              }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>Email</label> <br />
            <input
              value={form?.email}
              style={{ padding: "5px 10px" }}
              type="email"
              required
              onChange={(e) => {
                let { value } = e.target;
                setForm({ ...form, email: value });
              }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>Role</label> <br />
            <input
              value={form?.role}
              style={{ padding: "5px 10px" }}
              type="text"
              required
              onChange={(e) => {
                let { value } = e.target;
                setForm({ ...form, role: value });
              }}
            />
          </div>
          <div style={{ marginBottom: "10px" }}>
            <label>Salary</label> <br />
            <input
              value={form?.salary}
              style={{ padding: "5px 10px" }}
              type="number"
              required
              onChange={(e) => {
                let { value } = e.target;
                setForm({ ...form, salary: Number(value) });
              }}
            />
          </div>
          <div>
            {loading ? (
              "Loading..."
            ) : (
              <div
                style={{
                  display: "flex",
                  justifyContent: "center",
                  gap: "10px",
                }}
              >
                <button type="submit">Submit</button>
                <button onClick={() => navigate("/")}>Cancel</button>
              </div>
            )}
          </div>
        </div>
      </form>
      {err && <span style={{ marginTop: "10px", color: "red" }}>{err}</span>}{" "}
    </div>
  );
}

export default Addemployee;
