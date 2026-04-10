import React, { useEffect, useState } from "react";
import API from "../services/api";

function ResidentPackages({ loggedInUser }) {
  const [packages, setPackages] = useState([]);

  useEffect(() => {
    fetchResidentPackages();
  }, [loggedInUser]);

  const fetchResidentPackages = async () => {
    try {
      const response = await API.get(`/packages/resident/${loggedInUser.id}`);
      setPackages(response.data);
    } catch (error) {
      console.error("Error fetching resident packages:", error);
      alert("Failed to fetch resident packages");
    }
  };

  return (
    <div style={{ marginTop: "30px" }}>
      <h2>My Packages</h2>

      <table border="1" cellPadding="10" style={{ width: "100%" }}>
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
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="8">No packages found</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ResidentPackages;
