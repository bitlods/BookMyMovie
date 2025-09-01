import React from "react";
import { Link, Outlet, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import {
  Film,
  PlusCircle,
  ClipboardList,
  UserCircle,
  Users,
  LogOut,
} from "lucide-react";

const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    sessionStorage.clear();
    navigate("/login");
  };

  // For showing welcome message ONLY at /admin
  const isDefaultRoute = location.pathname === "/admin";

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-gray-900 text-white flex flex-col">
        <div className="p-4 text-2xl font-bold border-b border-gray-700">
          Admin Dashboard
        </div>
        <nav className="flex-1 p-4 space-y-3">
          <Link
            to="/admin/view-movies"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <Film size={20} /> View Movies
          </Link>
          <Link
            to="/admin/add-movies"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <PlusCircle size={20} /> Add Movies
          </Link>
          <Link
            to="/admin/view-bookings"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <ClipboardList size={20} /> View Bookings
          </Link>
          <Link
            to="/admin/view-customers"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <Users size={20} /> View Customers
          </Link>
          <Link
            to="/admin/Profile"
            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-800 transition"
          >
            <UserCircle size={20} /> My Profile
          </Link>
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t border-gray-700">
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-lg bg-red-600 hover:bg-red-700 transition"
          >
            <LogOut size={20} /> Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1">
        {isDefaultRoute ? (
          <div className="text-center mt-20">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Welcome to Admin Dashboard
            </h2>
            <p className="text-gray-600">
              Use the sidebar to manage movies, bookings, and customers.
            </p>
          </div>
        ) : (
          <Outlet />
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
