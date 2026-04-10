import React, { useState, useEffect } from "react";
import "./App.css";
import Login from "./components/Login";
import CreatePackage from "./components/CreatePackage";
import PackageList from "./components/PackageList";
import ResidentPackages from "./components/ResidentPackages";

function App() {
  const [refresh, setRefresh] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  const handleRefresh = () => {
    setRefresh(!refresh);
  };

  const handleLogin = (user) => {
    localStorage.setItem("user", JSON.stringify(user));
    setLoggedInUser(user);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setLoggedInUser(null);
  };

  useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setLoggedInUser(JSON.parse(savedUser));
    }
  }, []);

  if (!loggedInUser) {
    return (
      <div style={{ padding: "20px" }}>
        <h1>Apartment Package Management</h1>
        <Login onLogin={handleLogin} />
      </div>
    );
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Apartment Package Management</h1>

      <div style={{ marginBottom: "20px" }}>
        <p>
          Welcome, <strong>{loggedInUser.name}</strong> ({loggedInUser.role})
        </p>
        <button onClick={handleLogout}>Logout</button>
      </div>

      {loggedInUser.role === "ADMIN" && (
        <>
          <CreatePackage onPackageCreated={handleRefresh} />
          <PackageList refresh={refresh} />
        </>
      )}

      {loggedInUser.role === "RESIDENT" && (
        <ResidentPackages loggedInUser={loggedInUser} />
      )}
    </div>
  );
}

export default App;