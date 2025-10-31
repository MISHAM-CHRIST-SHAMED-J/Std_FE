import { Route, Routes } from "react-router-dom";
import { Suspense } from "react";
import Homepage from "./Components/HomePage.tsx";
import Addemployee from "./Components/Employee/addemployee";
import EmployeeDashboard from "./Components/Employee/dashboard.tsx";

function App() {
  const Loading = () => {
    return <>Loading...</>;
  };
  return (
    <>
      <Suspense fallback={<Loading />}>
        <Routes>
          <Route path="" element={<Homepage />}>
            <Route index element={<EmployeeDashboard />} />
            <Route path="/add_employee" element={<Addemployee />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;
