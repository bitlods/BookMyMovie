import React, { useState, useEffect } from "react";
import axios from "axios";
import { serverUrl, serverUrlAPI } from "../utils/Infos";
import Navbar from "../components/Navbar";
import {
  Trash2,
  CheckCircle,
  Clock,
  XCircle,
  Search,
  FileDown,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {jsPDF} from "jspdf";
import "jspdf-autotable";
import { jwtDecode } from "jwt-decode";

const ViewBooking = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const token = localStorage.getItem("token");
  const decoded = jwtDecode(token);
  const userId = decoded?.userId;
  const role = decoded?.role?.toUpperCase(); // Normalize role

  // Fetch bookings
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        let res;
        if (role === "ADMIN") {
          res = await axios.get(`${serverUrlAPI}admin/bookings`, {
            headers: { Authorization: `Bearer ${token}` },
          });
        } else {
          res = await axios.get(`${serverUrlAPI}bookings/user/${userId}`, {
            headers: { Authorization: `Bearer ${token}` },
          });
        }
        setBookings(res.data);
      } catch (err) {
        console.error("Error fetching bookings:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookings();
  }, [role, userId]);

  // Cancel Booking (User)
  const cancelBooking = async (id) => {
    try {
      await axios.put(
        `${serverUrl}api/bookings/cancel/${id}`,
        { status: "CANCELLED", payment: "REFUNDED" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === id
            ? { ...b, status: "CANCELLED", payment: "REFUNDED" }
            : b
        )
      );
    } catch (err) {
      console.error("Error cancelling booking:", err);
    }
  };

  // Confirm Booking (Admin)
  const confirmBooking = async (id) => {
    try {
      await axios.put(
        `${serverUrlAPI}admin/confirm/${id}`,
        { status: "CONFIRMED" },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setBookings((prev) =>
        prev.map((b) =>
          b.bookingId === id ? { ...b, status: "CONFIRMED" } : b
        )
      );
    } catch (err) {
      console.error("Error confirming booking:", err);
    }
  };

  // Filter (Admin search)
  const filteredBookings =
    role === "ADMIN"
      ? bookings.filter(
          (b) =>
            b.username?.toLowerCase().includes(search.toLowerCase()) ||
            b.title?.toLowerCase().includes(search.toLowerCase())
        )
      : bookings;

const downloadPDF = () => {
  const doc = new jsPDF();
 console.log("Download triggered ✅", filteredBookings);
  // Title
  doc.setFontSize(16);
  doc.text("Booking Report", 14, 15);

  // Table
  doc.autoTable({
    head: [
      role === "ADMIN"
        ? ["User", "Movie", "Language", "Seats", "Showtime", "Price", "Status", "Payment"]
        : ["Movie", "Language", "Seats", "Showtime", "Price", "Status", "Payment"],
    ],
    body: filteredBookings.map((b) =>
      role === "ADMIN"
        ? [
            b.username,
            b.title,
            b.language,
            b.seats,
            b.showtime,
            `₹${b.totalPrice}`,
            b.status,
            b.payment,
          ]
        : [
            b.title,
            b.language,
            b.seats,
            b.showtime,
            `₹${b.totalPrice}`,
            b.status,
            b.payment,
          ]
    ),
    startY: 25, 
    styles: { fontSize: 10 },
  });

  // Download
  doc.save("bookings.pdf");
};

  
 if (loading)
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <div className="text-center">
        <img
          src="https://i.pinimg.com/originals/43/3d/83/433d83f7e481f35245f8c6bb7c7591d8.gif"
          alt="Loading..."
          className="mx-auto w-40 h-40"
        />
        <p className="mt-4 text-lg text-white">Loading...</p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      {role === "USER" && (
        <>
          <Navbar />
          <div className="h-12 bg-gray-900"></div>
        </>
      )}
      <div className="p-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-extrabold tracking-wide flex items-center gap-2">
            🎥 View Bookings
          </h1>

          <div className="flex gap-3">
            {role === "ADMIN" && (
              <div className="flex items-center bg-gray-800 px-3 py-2 rounded-xl shadow-inner">
                <Search size={18} className="text-gray-400 mr-2" />
                <input
                  type="text"
                  placeholder="Search by User or Movie..."
                  className="bg-transparent outline-none text-sm w-40"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            )}
            <Button
              onClick={downloadPDF}
              className="bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl shadow-lg">
              <FileDown size={16} className="mr-1" /> Download PDF
            </Button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto rounded-xl shadow-2xl">
          <table className="min-w-full text-sm border-collapse">
            <thead className="bg-gray-700 text-gray-200 uppercase text-xs">
              <tr>
                {role === "ADMIN" && (
                  <th className="px-4 py-3 text-left">User</th>
                )}
                <th className="px-4 py-3 text-left">Movie</th>
                <th className="px-4 py-3">Language</th>
                <th className="px-4 py-3">Seats</th>
                <th className="px-4 py-3">Showtime</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Payment</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredBookings.map((booking, index) => (
                <tr
                  key={booking.bookingId}
                  className={`transition-colors duration-200 ${
                    index % 2 === 0 ? "bg-gray-800" : "bg-gray-900"
                  } hover:bg-gray-700`}
                >
                  {role === "ADMIN" && (
                    <td className="px-4 py-3">{booking.username}</td>
                  )}
                  <td className="px-4 py-3 font-medium">{booking.title}</td>
                  <td className="px-4 py-3">{booking.language}</td>
                  <td className="px-4 py-3">{booking.seats}</td>
                  <td className="px-4 py-3">{booking.showtime}</td>
                  <td className="px-4 py-3">₹{booking.totalPrice}</td>
                  <td className="px-4 py-3">
                    {booking.status === "CONFIRMED" ? (
                      <span className="text-green-400 flex items-center gap-1 justify-center">
                        <CheckCircle size={16} /> Confirmed
                      </span>
                    ) : booking.status === "CANCELLED" ? (
                      <span className="text-red-400 flex items-center gap-1 justify-center">
                        <XCircle size={16} /> Cancelled
                      </span>
                    ) : (
                      <span className="text-yellow-400 flex items-center gap-1 justify-center">
                        <Clock size={16} /> Pending
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">{booking.payment}</td>
                  <td className="px-4 py-3 flex gap-2 justify-center">
                    {/* User Cancel Button */}
                    {role === "USER" && booking.status === "PENDING" && (
                      <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => cancelBooking(booking.bookingId)}
                        className="bg-red-600 hover:bg-red-700 rounded-lg"
                      >
                        <Trash2 size={14} className="mr-1" /> Cancel
                      </Button>
                    )}

                    {/* Admin Confirm Button */}
                    {role === "ADMIN" && booking.status === "PENDING" && (
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => confirmBooking(booking.bookingId)}
                        className="bg-green-600 hover:bg-green-700 rounded-lg"
                      >
                        <CheckCircle size={14} className="mr-1" /> Confirm
                      </Button>
                    )}

                    {/* If confirmed or cancelled → no actions */}
                    {(role === "USER" || role === "ADMIN") &&
                      booking.status !== "PENDING" && (
                        <span className="text-gray-400 text-xs flex items-center gap-1">
                          <XCircle size={14} /> No Action
                        </span>
                      )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ViewBooking;
