
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import api from "../api/axios.jsr";

const initialForm = {
  clubName: "",
  coordinator: "",
  context: "",
  email: "",
  category: "",
};

function ClubForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!id) {
      setForm(initialForm);
      return;
    }

    async function loadClub() {
      setLoading(true);
      setError("");

      try {
        const response = await api.get(`/students/${id}`);
        const club = response.data;

        setForm({
          clubName: club.clubName ?? "",
          coordinator: club.coordinator ?? "",
          context: club.context ?? "",
          email: club.email ?? "",
          category: club.category ?? "",
        });
      } catch (err) {
        setError("Failed to load club details.");
      } finally {
        setLoading(false);
      }
    }

    loadClub();
  }, [id]);

  function handleChange(event) {
    const { name, value } = event.target;

    setForm((previousForm) => ({
      ...previousForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      if (id) {
        await api.put(`/students/${id}`, form);
      } else {
        await api.post("/students", form);
      }

      navigate("/clubs");
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Failed to save club. Please check the backend."
      );
    } finally {
      setLoading(false);
    }
  }

  if (loading && id && !form.clubName) {
    return <p>Loading club details...</p>;
  }

  return (
    <div className="form-container">
      <form className="auth-card" onSubmit={handleSubmit}>
        <h2>{id ? "Edit Club" : "Add New Club"}</h2>

        {error && (
          <p className="error-message">{error}</p>
        )}

        <label htmlFor="clubName">Club Name</label>
        <input
          id="clubName"
          type="text"
          name="clubName"
          value={form.clubName}
          onChange={handleChange}
          placeholder="Enter club name"
          required
        />

        <label htmlFor="coordinator">Coordinator</label>
        <input
          id="coordinator"
          type="text"
          name="coordinator"
          value={form.coordinator}
          onChange={handleChange}
          placeholder="Enter coordinator name"
          required
        />

        <label htmlFor="context">Description / Context</label>
        <textarea
          id="context"
          name="context"
          value={form.context}
          onChange={handleChange}
          placeholder="Enter club description"
          rows={4}
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter club email"
          required
        />

        <label htmlFor="category">Category</label>
        <input
          id="category"
          type="text"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Enter club category"
          required
        />

        <button type="submit" disabled={loading}>
          {loading
            ? "Saving..."
            : id
              ? "Update Club"
              : "Add Club"}
        </button>

        <p>
          <Link to="/clubs">Back to Clubs</Link>
        </p>
      </form>
    </div>
  );
}

export default ClubForm;
