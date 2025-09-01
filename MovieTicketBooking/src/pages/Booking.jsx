import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import axios from "axios";
import {
  Ticket,
  CreditCard,
  Clock,
  Film,
  Languages,
  Calendar,
  Monitor,
} from "lucide-react";
import { serverUrlAPI } from "../utils/Infos";
import toast from "react-hot-toast";
import Navbar from "../components/Navbar";

export default function Bookings({ token }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Decode JWT
  const decoded = jwtDecode(token);
  const userId = decoded?.userId;
  const username = decoded?.username;

  const [movie, setMovie] = useState(null);
  const [showtime, setShowtime] = useState("");
  const [language, setLanguage] = useState("");
  const [payment, setPayment] = useState("UPI");
  const [bookingDate, setBookingDate] = useState("");
  const [loading, setLoading] = useState(false);

  // Seats state
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [bookedSeats, setBookedSeats] = useState({ confirmed: [], pending: [] });

  // Fetch movie details
  useEffect(() => {
    axios
      .get(`${serverUrlAPI}movies/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setMovie(res.data))
      .catch((err) => console.error(err));
  }, [id, token]);

  // Fetch booked seats for selected date & showtime
  useEffect(() => {
    if (bookingDate && showtime) {
      axios
        .get(`${serverUrlAPI}bookings/bookedSeats`, {
          params: { movieId: id, date: bookingDate, showtime },
          headers: { Authorization: `Bearer ${token}` },
        })
        .then((res) => {
          // Ensure structure { confirmed: [], pending: [] }
          setBookedSeats({
            confirmed: res.data.confirmed || [],
            pending: res.data.pending || [],
          });
        })
        .catch((err) => console.error(err));
    }
  }, [id, bookingDate, showtime, token]);

  if (!movie)
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-center">
          <img
            src="https://cdn.dribbble.com/users/68398/screenshots/3687284/loader_800.gif"
            alt="Loading..."
            className="mx-auto w-40 h-40"
          />
          <p className="mt-4 text-lg text-white">Loading...</p>
        </div>
      </div>
    );

  const pricePerSeat = movie.ticketprice || 150;
  const totalPrice = selectedSeats.length * pricePerSeat;

  // Toggle seat selection
  const toggleSeat = (seat) => {
    const allBooked = [...bookedSeats.confirmed, ...bookedSeats.pending];
    if (allBooked.includes(seat)) return; // cannot select booked seat
    setSelectedSeats((prev) =>
      prev.includes(seat) ? prev.filter((s) => s !== seat) : [...prev, seat]
    );
  };

  // Booking Handler
  const handleBooking = async () => {
    if (!showtime || !language || !bookingDate) {
      toast.error("Please select date, showtime and language.");
      return;
    }

    if (selectedSeats.length === 0) {
      toast.error("Please select at least one seat.");
      return;
    }

    const bookingPayload = {
      userId,
      username,
      movieId: movie.movieId,
      title: movie.title,
      language,
      seatCount: selectedSeats.length,
      seats: selectedSeats.join(","),
      showtime,
      totalPrice,
      status: "PENDING",
      payment,
      bookingDate,
    };

    try {
      setLoading(true);
      await axios.post(`${serverUrlAPI}bookings/addBooking`, bookingPayload, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Booking successful 🎉");
      navigate("/");
    } catch (err) {
      console.error(err);
      toast.error("Booking failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-gray-900 via-black to-gray-900 text-white">
      <Navbar className="bg-black/70 border border-gray-700"/>

      <div className="mt-6 flex items-center justify-center">
        <div className="w-[600px] bg-black/70 border border-gray-700 shadow-2xl rounded-2xl p-6 space-y-6">
          {/* Header */}
          <h2 className="text-3xl font-bold text-center flex items-center justify-center gap-2">
            <Film size={26} className="text-blue-400" /> Book Your Ticket
          </h2>

          {/* Movie Info */}
          <div className="space-y-1 text-gray-300">
            <p>
              <span className="font-semibold">Movie:</span> {movie.title}
            </p>
            <p>
              <span className="font-semibold">Price per Seat:</span> ₹{pricePerSeat}
            </p>
          </div>

          {/* Date Picker */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-400 mb-1 flex items-center gap-2">
              <Calendar size={16} className="text-pink-400" /> Select Date
            </label>
            <input
              type="date"
              min={new Date().toISOString().split("T")[0]} // no past dates
              value={bookingDate}
              onChange={(e) => setBookingDate(e.target.value)}
              className="w-full p-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-pink-500"
            />
          </div>

          {/* Language Dropdown */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-400 mb-1 flex items-center gap-2">
              <Languages size={16} className="text-purple-400" /> Select Language
            </label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="w-full p-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-purple-500"
            >
              <option value="">Choose language</option>
              {movie.language?.split(",").map((lang, idx) => (
                <option key={idx} value={lang.trim()}>
                  {lang.trim()}
                </option>
              ))}
            </select>
          </div>

         {/* Showtime Dropdown */}
<div className="space-y-2">
  <label className="block text-sm text-gray-400 mb-1 flex items-center gap-2">
    <Clock size={16} className="text-yellow-400" /> Select Showtime
  </label>
  <select
    value={showtime}
    onChange={(e) => setShowtime(e.target.value)}
    className="w-full p-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-yellow-500"
  >
    <option value="">Choose showtime</option>
    {movie.showTime
      ?.split(",")
      .map((time) => time.trim())
      .filter((trimmed) => {
        // Only check expiry if booking date is today
        if (bookingDate === new Date().toISOString().split("T")[0]) {
          const parts = trimmed.split(" - ");
          const endTimeStr = parts[1]?.trim();
          if (!endTimeStr) return true;

          try {
            const [hours, minutes, period] = endTimeStr.match(/(\d+):(\d+)\s?(AM|PM)/i).slice(1);
            let endHour = parseInt(hours, 10);
            const endMinute = parseInt(minutes, 10);

            if (period.toUpperCase() === "PM" && endHour !== 12) endHour += 12;
            if (period.toUpperCase() === "AM" && endHour === 12) endHour = 0;

            const now = new Date();
            const endDate = new Date();
            endDate.setHours(endHour, endMinute, 0, 0);

            return now <= endDate; // keep only upcoming
          } catch (err) {
            console.error("Time parse error:", err);
            return true; // fallback keep
          }
        }
        return true; // for future dates keep all
      })
      .map((validTime, idx) => (
        <option key={idx} value={validTime}>
          {validTime}
        </option>
      ))}
  </select>
</div>


       {/* Seat Selection Grid */}
<div className="space-y-2">
  <label className="block text-sm text-gray-400 mb-1 flex items-center gap-2">
    <Monitor size={16} className="text-red-400" /> Select Seats
  </label>
  <div className="grid grid-cols-10 gap-2 text-center">
    {Array.from({ length: 50 }, (_, i) => {
      const seat = `S${i + 1}`;
      const isSelected = selectedSeats.includes(seat);
      const isConfirmed = bookedSeats.confirmed.includes(seat);
      const isPending = bookedSeats.pending.includes(seat);

      let seatStyle = "";
      if (isConfirmed) {
        seatStyle = "bg-red-500 text-white cursor-not-allowed"; // ❌ Confirmed (red, disabled)
      } else if (isPending) {
        seatStyle = "bg-yellow-500 text-black cursor-not-allowed"; // ⏳ Pending (yellow, disabled)
      } else if (isSelected) {
        seatStyle = "bg-blue-500 text-white"; // ✅ Selected by user
      } else {
        seatStyle =
          "bg-gray-700 text-gray-300 hover:bg-gray-600"; // 🟦 Available
      }

      return (
        <button
          key={seat}
          onClick={() => toggleSeat(seat)}
          disabled={isConfirmed || isPending} // Cancelled seats won't be in confirmed/pending → selectable
          className={`p-2 rounded-lg text-sm ${seatStyle}`}
        >
          {seat}
        </button>
      );
    })}
  </div>
</div>


          {/* Payment Dropdown */}
          <div className="space-y-2">
            <label className="block text-sm text-gray-400 mb-1 flex items-center gap-2">
              <CreditCard size={16} className="text-green-400" /> Payment Method
            </label>
            <select
              value={payment}
              onChange={(e) => setPayment(e.target.value)}
              className="w-full p-2 bg-gray-800 border border-gray-600 rounded-lg text-white focus:ring-2 focus:ring-green-500"
            >
              <option value="UPI">UPI</option>
              <option value="PhonePe">PhonePe</option>
              <option value="GooglePay">Google Pay</option>
              <option value="Paytm">Paytm</option>
            </select>
          </div>

          {/* Total Price */}
          <div className="text-xl font-semibold text-center text-blue-400">
            Total: ₹{totalPrice}
          </div>

          {/* Book Now Button */}
          <button
            onClick={handleBooking}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-lg py-3 text-lg font-semibold flex items-center justify-center gap-2 transition-all"
          >
            <Ticket size={18} /> {loading ? "Booking..." : "Book Now"}
          </button>
        </div>
      </div>
    </div>
  );
}
