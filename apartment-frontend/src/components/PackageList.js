import React, { useEffect, useState } from "react";
import API from "../services/api";

function PackageList({ refresh }) {
  const [packages, setPackages] = useState([]);

  const fetchPackages = async () => {
    try {
      const response = await API.get("/packages");
      setPackages(response.data);
    } catch (error) {
      console.error("Error fetching packages:", error);
    }
  };

  const markAsPickedUp = async (id) => {
    try {
      await API.put(`/packages/${id}/pickup`);
      alert("Package marked as picked up");
      fetchPackages();
    } catch (error) {
      console.error("Error updating package:", error);
      alert("Failed to update package");
    }
  };

  useEffect(() => {
    fetchPackages();
  }, [refresh]);

  return (
    <div>
      <h2>All Packages</h2>
      <button onClick={fetchPackages}>Refresh Packages</button>

      <table border="1" cellPadding="10" style={{ marginTop: "15px", width: "100%" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Tracking Number</th>
            <th>Courier</th>
            <th>Status</th>
            <th>Resident Name</th>
            <th>Apartment</th>
            <th>Arrived At</th>
            <th>Picked Up At</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {packages.length > 0 ? (
            packages.map((pkg) => (
              <tr key={pkg.id}>
                <td>{pkg.id}</td>
                <td>{pkg.trackingNumber}</td>
                <td>{pkg.courier}</td>
                <td>{pkg.status}</td>
                <td>{pkg.residentName}</td>
                <td>{pkg.apartmentNumber}</td>
                <td>{pkg.arrivedAt}</td>
                <td>{pkg.pickedUpAt || "Not picked up"}</td>
                <td>
                  {pkg.status !== "PICKED_UP" ? (
                    <button onClick={() => markAsPickedUp(pkg.id)}>
                      Mark as Picked Up
                    </button>
                  ) : (
                    "Completed"
                  )}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="9">No packages found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default PackageList;
