import { useParams, Link } from "react-router-dom";
import workers from "../data/workers";
import "./worklist.css";

import { useState } from "react";


function WorkerList() {
  const { category } = useParams();

  const [location, setLocation] = useState("");
  const [name, setName] = useState("");

  const filteredWorkers = workers.filter(
    (worker) =>
      worker.category === category &&
      worker.location.toLowerCase().includes(location.toLowerCase()) &&
      worker.name.toLowerCase().includes(name.toLowerCase())
  );

  return (
    <div className="worker-page">
      <h1>{category.toUpperCase()} Workers</h1>

      <input
        type="text"
        placeholder="Search by location (e.g. Delhi)"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
      />

      <input
        type="text"
        placeholder="Search by worker name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <div className="worker-grid">
        {filteredWorkers.map((worker) => (
          <div key={worker.id} className="worker-card">
            <h3>{worker.name}</h3>
            <p><strong>Experience:</strong> {worker.experience}</p>
            <p><strong>Location:</strong> {worker.location}</p>
            <p><strong>Phone:</strong> {worker.phone}</p>

            <Link to={`/worker/${worker.id}`}>
              <button>View Details</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WorkerList;
