import React from "react";
import CreatePackage from "./components/CreatePackage";
import PackageList from "./components/PackageList";

function App() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Apartment Package Management</h1>
      <CreatePackage onPackageCreated={() => window.location.reload()} />
      <PackageList />
    </div>
  );
}

export default App;