import React, { useEffect, useState } from "react";
import "./index.css";
import { BASE_URL } from "../../Helper";
import axios from "axios";
import { useNavigate } from "react-router-dom";

type DATA = {
  name: string;
  role: string;
  email: string;
  salary: number;
  _id: string;
};

function EmployeeDashboard() {
  const navigate = useNavigate();
  const [data, setData] = useState<DATA | any>([]);
  const [loading, setLoading] = useState(false);

  let getData = async () => {
    try {
      setLoading(true);
      let res = await axios.get(`${BASE_URL}/getallEmployee`);
      let { data } = res?.data;
      setData(data?.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const deleteEmployee = async (id: string) => {
    if (confirm("Do you want to delete this employee ?")) {
      try {
        await axios.patch(`${BASE_URL}/deleteEmployee?id=${id}`);
        getData();
      } catch (error) {
        console.error(error);
      }
    } else {
      console.log("Request Cancelled!");
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        paddingTop: "50px",
      }}
    >
      {loading ? (
        <>
          <div>Loading...</div>
        </>
      ) : data?.length === 0 ? (
        <>
          <div>No Data Found</div>
        </>
      ) : (
        <table>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Role</th>
            <th>Salary</th>
            <th>Action</th>
          </tr>

          {data?.map((item: DATA, i: number) => {
            return (
              <tr key={i}>
                <td>{item?.name}</td>
                <td>{item?.email}</td>
                <td>{item?.role}</td>
                <td>{item?.salary}</td>
                <td style={{ display: "flex", gap: "10px" }}>
                  <button
                    onClick={() => navigate("/add_employee", { state: item })}
                  >
                    Edit
                  </button>
                  <button onClick={() => deleteEmployee(item?._id)}>
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </table>
      )}
    </div>
  );
}

export default EmployeeDashboard;
