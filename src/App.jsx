import React, { useContext, useEffect, useState } from "react";
import Login from "./components/Auth/Login";
import EmployeeDashboard from "./components/Dashboard/EmployeeDashboard";
import AdminDashboard from "./components/Dashboard/AdminDashboard";
import { AuthContext } from "./context/AuthProvider";

const App = () => {
  const [userRole, setUserRole] = useState(null);
  const [loggedInUserData, setLoggedInUserData] = useState(null);
  const { userData, setUserData } = useContext(AuthContext); // ✅ fixed here

  useEffect(() => {
    const loggedInUser = localStorage.getItem("loggedInUser");

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser);
      setUserRole(userData.role);
      setLoggedInUserData(userData.data);
    }
  }, []);

  const handleLogin = (email, password) => {
    // admin login
    if (email === "admin@example.com" && password === "123") {
      setUserRole("admin");
      localStorage.setItem("loggedInUser", JSON.stringify({ role: "admin" }));
      return;
    }

    // employee login
    else if (userData && userData.employees) {
      const employee = userData.employees.find(
        (e) => e.email === email && e.password === password
      );

      if (employee) {
        setUserRole("employee");
        setLoggedInUserData(employee);
        localStorage.setItem(
          "loggedInUser",
          JSON.stringify({ role: "employee", data: employee })
        );
        return;
      }
    }

    alert("Invalid Credentials");
  };

  return (
    <>
      {!userRole && <Login handleLogin={handleLogin} />}
      {userRole === "admin" && <AdminDashboard changeUser={setUserRole} />}
      {userRole === "employee" && (
        <EmployeeDashboard data={loggedInUserData} changeUser={setUserRole} />
      )}
    </>
  );
};

export default App;
