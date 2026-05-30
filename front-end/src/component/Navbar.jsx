import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await axios.get(
        "http://localhost:5000/api/auth/logout",
        { withCredentials: true }
      );

     

      // redirect to login
      navigate("/");
    } catch (error) {
      console.log(error);
      alert("Logout failed");
    }
  };

  return (
    <nav className="bg-blue-700 text-white p-4 flex justify-between">

      <h1 className="font-bold">
        <Link to="/">Rugoma Global Technologies</Link>
      </h1>

      <div className="space-x-4">
        <Link to="/items">Vistor-IN</Link>
        <Link to="/sales">Vistor_out</Link>
        <Link to="/reports">Report</Link>

        <button
          onClick={logout}
          className="bg-red-500 px-3 py-1 rounded"
        >
          Logout
        </button>
      </div>

    </nav>
  );
}