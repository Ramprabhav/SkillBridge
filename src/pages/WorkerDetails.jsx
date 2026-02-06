import { useParams } from "react-router-dom";
import workers from "../data/workers";
import { Link } from "react-router-dom";

function WorkerDetails() {
  const { id } = useParams();

  // convert id to number
  const worker = workers.find(w => w.id === Number(id));

  // very important safety check
  if (!worker) {
    return <h2>Worker not found</h2>;
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>{worker.name}</h1>
      <p><strong>Category:</strong> {worker.category}</p>
      <p><strong>Experience:</strong> {worker.experience}</p>
      <p><strong>Location:</strong> {worker.location}</p>
      <p><strong>Phone:</strong> {worker.phone}</p>
      <Link to={`/book/${worker.id}`}>
      <button>Hire Now</button>
      </Link>
    </div>
  );
}

export default WorkerDetails;
