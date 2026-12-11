
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api";

function Clubs() {
  const [clubs, setClubs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchClubs();
  }, []);

  async function fetchClubs() {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/students");
      setClubs(response.data);
    } catch (err) {
      setError("Failed to load clubs. Check whether the backend is running.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(id) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this club?"
    );

    if (!confirmed) return;

    try {
      await api.delete(`/students/${id}`);

      setClubs((previousClubs) =>
        previousClubs.filter((club) => club.id !== id)
      );
    } catch (err) {
      setError("Failed to delete the club. Please try again.");
    }
  }

  if (loading) {
    return <p>Loading clubs...</p>;
  }

  return (
    <div className="clubs-page">
      <div className="page-heading">
        <h2>All Clubs</h2>

        <Link to="/clubs/new" className="primary-link">
          + Add New Club
        </Link>
      </div>

      {error && (
        <div className="error-message">
          {error}
          <button onClick={fetchClubs}>Retry</button>
        </div>
      )}

      {!error && clubs.length === 0 && (
        <p>No clubs available. Add your first club!</p>
      )}

      <div className="club-grid">
        {clubs.map((club) => (
          <div className="club-card" key={club.id}>
            <h3>{club.clubName}</h3>

            <p>
              <strong>Coordinator:</strong> {club.coordinator}
            </p>

            <p>
              <strong>Description:</strong> {club.context}
            </p>

            <p>
              <strong>Email:</strong> {club.email}
            </p>

            <p>
              <strong>Category:</strong> {club.category}
            </p>

            <div className="club-actions">
              <Link
                to={`/clubs/edit/${club.id}`}
                className="primary-link"
              >
                Edit
              </Link>

              <button
                type="button"
                className="delete-button"
                onClick={() => handleDelete(club.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Clubs;
