import React, { useEffect, useState } from "react";
import API from "../services/api";

function CreatePackage({ onPackageCreated }) {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [courier, setCourier] = useState("");
  const [residentId, setResidentId] = useState("");
  const [residents, setResidents] = useState([]);

  useEffect(() => {
    fetchResidents();
  }, []);

  const fetchResidents = async () => {
    try {
      const response = await API.get("/users");
      const residentUsers = response.data.filter((user) => user.role === "RESIDENT");
      setResidents(residentUsers);
    } catch (error) {
      console.error("Error fetching residents:", error);
      alert("Failed to load residents");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!residentId) {
      alert("Please select a resident");
      return;
    }

    const packageData = {
      trackingNumber,
      courier,
      residentId: Number(residentId),
    };

    try {
      await API.post("/packages", packageData);
      alert("Package created successfully");

      setTrackingNumber("");
      setCourier("");
      setResidentId("");

      onPackageCreated();
    } catch (error) {
      console.error("Error creating package:", error);
      alert("Failed to create package");
    }
  };

  return (
    <div style={{ marginBottom: "30px" }}>
      <h2>Create Package</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Tracking Number: </label>
          <input
            type="text"
            value={trackingNumber}
            onChange={(e) => setTrackingNumber(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Courier: </label>
          <input
            type="text"
            value={courier}
            onChange={(e) => setCourier(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Resident: </label>
          <select
            value={residentId}
            onChange={(e) => setResidentId(e.target.value)}
            required
          >
            <option value="">Select Resident</option>
            {residents.map((resident) => (
              <option key={resident.id} value={resident.id}>
                {resident.name} - {resident.apartmentNumber}
              </option>
            ))}
          </select>
        </div>

        <button type="submit" style={{ marginTop: "10px" }}>
          Add Package
        </button>
      </form>
    </div>
  );
}

export default CreatePackage;