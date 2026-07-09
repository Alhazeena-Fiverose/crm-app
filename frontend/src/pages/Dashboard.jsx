import { useNavigate } from "react-router-dom";

function Dashboard() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-5 text-center">

        <h1>CRM Dashboard</h1>

        <p className="mt-3">
          Welcome to Customer Relationship Management System
        </p>

        <div className="mt-4">

          <button
            className="btn btn-primary me-3"
            onClick={() => navigate("/customers")}
          >
            Manage Customers
          </button>

          <button
            className="btn btn-danger"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;