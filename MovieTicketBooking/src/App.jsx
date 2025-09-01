import "./App.css";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Toaster } from "react-hot-toast";

// Pages
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ViewMovies from "./pages/ViewMovies";
import MyProfile from "./pages/MyProfile";
import Bookings from "./pages/Booking";
import ViewBookings from "./pages/ViewBookings";
import CustomerTable from "./pages/Tempadmin/CustomerTable";
import EditMovie from "./pages/Tempadmin/EditMovies";

// Admin pages
import AdminDashboard from "./pages/Tempadmin/AdminDashboard";
import AddMovies from "./pages/Tempadmin/AddMovies";

import { useState, useEffect } from "react";
import ForgetPassword from "./pages/ForgetPassword";

const queryClient = new QueryClient();

const getRole = () => {
  const token = localStorage.getItem("token");
  if (!token) return null;
  try {
    const payload = JSON.parse(atob(token.split(".")[1]));
    return payload.role;
  } catch {
    return null;
  }
};

function App() {
  const [role, setRole] = useState(getRole());

  useEffect(() => {
    const checkRole = () => setRole(getRole());
    window.addEventListener("storage", checkRole);
    return () => window.removeEventListener("storage", checkRole);
  }, []);

  const [movies, setMovies] = useState([]);

  const handleAddMovie = (movie) => {
    setMovies((prev) => [...prev, movie]);
  };

  const token = localStorage.getItem("token");

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          {/* Root route guard */}
          <Route
            path="/"
            element={
              role === "ADMIN" ? <Navigate to="/admin" replace /> : <Home />
            }
          />

          {/* Public Routes */}
          <Route
            path="/login"
            element={<Login onLogin={() => setRole(getRole())} />}
          />
          <Route path="/register" element={<Register />} />
          <Route path="/forget" element={<ForgetPassword />} />

          {/* Common Routes */}
          <Route
            path="/view-movies"
            element={<ViewMovies movies={movies} role={role} />}
          />
          <Route path="/Profile" element={<MyProfile />} />
          <Route path="/view-bookings" element={<ViewBookings />} />
          <Route path="/Bookings/:id" element={<Bookings token={token} />} />

          {/* Admin Routes (Protected) */}
          <Route
            path="/admin/*"
            element={
              role === "ADMIN" ? (
                <AdminDashboard />
              ) : (
                <Navigate to="/" replace />
              )
            }
          >
            {/* ✅ Default redirect for /admin */}
            <Route index element={<Navigate to="view-movies" replace />} />

            <Route
              path="add-movies"
              element={<AddMovies onAddMovie={handleAddMovie} />}
            />
            <Route
              path="view-movies"
              element={<ViewMovies movies={movies} role={role} />}
            />
            <Route path="view-bookings" element={<ViewBookings />} />
            <Route path="Profile" element={<MyProfile />} />
            <Route path="view-customers" element={<CustomerTable />} />
            <Route path="edit-movie/:id" element={<EditMovie />} />
          </Route>

          {/* Fallback for unknown routes */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Router>
      <Toaster />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
