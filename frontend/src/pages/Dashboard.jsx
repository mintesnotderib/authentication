
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Get the real user information from the backend
  useEffect(() => {
    const getProfile = async () => {
      try {
        const response = await API.get("/auth/profile");

        setUser(response.data.user);
      } catch (err) {
        setError(
          err.response?.data?.message || "Could not load your profile."
        );

        // Invalid or expired token: log out
        if (err.response?.status === 401) {
          localStorage.removeItem("token");
          localStorage.removeItem("user");
          navigate("/login");
        }
      } finally {
        setLoading(false);
      }
    };

    getProfile();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
        Loading your profile...
      </div>
    );
  }

  if (error || !user) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-950 text-white">
        <p className="mb-4 text-red-400">{error || "Profile unavailable."}</p>
        <button onClick={handleLogout} className="rounded-lg bg-red-600 px-5 py-2">
          Back to Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <nav className="flex items-center justify-between border-b border-slate-800 px-8 py-5">
        <h1 className="text-2xl font-bold text-blue-500">MyAuth</h1>

        <button
          onClick={handleLogout}
          className="rounded-lg bg-red-600 px-5 py-2 font-medium hover:bg-red-700"
        >
          Logout
        </button>
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-16">
        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-8">
          <h2 className="text-3xl font-bold">
            Welcome, {user.name}!
          </h2>

          <p className="mt-3 text-slate-400">
            Your profile was successfully loaded from the backend.
          </p>

          <div className="mt-8 rounded-xl bg-slate-800 p-6">
            <h3 className="text-xl font-semibold">Account Information</h3>

            <p className="mt-4 text-slate-300">Name: {user.name}</p>
            <p className="mt-2 text-slate-300">Email: {user.email}</p>
          </div>
        </div>
      </main>
    </div>
  );
}

export default Dashboard;