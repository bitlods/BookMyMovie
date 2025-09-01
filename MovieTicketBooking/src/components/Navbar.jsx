import { Link, useNavigate, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect, useState } from "react";
import { Home, LogIn, UserPlus,Film, ClipboardList,UserCircle, LogOut } from "lucide-react";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [loginStatus, setLoginStatus] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    setLoginStatus(!!token);
  }, [location]);

  const handleLogoutConfirm = () => {
    localStorage.removeItem("token");
    toast.success("Logged out successfully");
    setLoginStatus(false);
     sessionStorage.clear();
    navigate("/");
  };

  return (
    <nav className="bg-transparent fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center">
        {/* Left side logo + brand */}
         <Link to="/" className="flex items-center space-x-3">
        <div className="flex items-center space-x-3">
          <img
            src="https://raw.githubusercontent.com/bitlods/Todo/4e1e14a526331cc6f3ca659176bc15c3dad46372/Logo.png"
            alt="logo"
            className="w-10 h-10"
          />
          <span className="font-bold text-2xl text-white">BookMyMovie</span>
        </div>
        </Link>
        {/* Right side navigation */}
        <div className="flex items-center gap-8 ml-auto">
          <Link
            to="/"
            className="relative group flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition"
          >
            <Home className="w-5 h-5" /> Home
            <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
          </Link>
          {!loginStatus && (
            <Link
              to="/login"
              className="relative group flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition"
            >
              <LogIn className="w-5 h-5" /> Login
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          )} 
          {!loginStatus && (
            <Link
              to="/register"
              className="relative group flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition"
            >
              <UserPlus className="w-5 h-5" /> Signup
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          )}
          {loginStatus && (
            <Link
              to="/view-movies"
              className="relative group flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition"
            >
              <Film className="w-5 h-5" /> Movie
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          )}
          {loginStatus && (
            <Link
              to="/view-bookings"
              className="relative group flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition"
            >
              <ClipboardList className="w-5 h-5" />View Bookings
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          )}
          {loginStatus && (
            <Link
              to="/Profile"
              className="relative group flex items-center gap-2 text-white font-bold text-xl hover:text-blue-400 transition"
            >
              <UserCircle className="w-5 h-5" /> My Profile
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-blue-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          )}
          {loginStatus && (
            <button
              onClick={handleLogoutConfirm} 
              className="relative group flex items-center gap-2 text-red-500 font-bold text-xl hover:text-red-700 transition"
            >
              <LogOut className="w-5 h-5" /> Logout
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-red-500 transition-all duration-300 group-hover:w-full"></span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}


export default Navbar;
