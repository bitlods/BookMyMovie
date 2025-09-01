import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
// import jsPDF from "jspdf";
import "jspdf-autotable";
import { serverUrl } from "../../utils/Infos";
export default function CustomerTable() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("name-asc");
  const [page, setPage] = useState(0);
  const rowsPerPage = 10;

  // 🔹 Fetch Users
  useEffect(() => {
    const fetchUsers = async () => {
    const token = localStorage.getItem("token");
      try {
        const res = await axios.get(`${serverUrl}api/admin/getAllUsers`,
        { headers: { Authorization: `Bearer ${token}` } ,
          params: {
            page: 0,
            size: 100,
            sortBy: "username",
            order: "asc",
          },
        });
        setCustomers(res.data.content || res.data);
      } catch (err) {
        console.error("Error fetching users:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // 🔹 Filter + Sort
  const filtered = useMemo(() => {
    let rows = [...customers];

    if (query.trim()) {
      const q = query.toLowerCase();
      rows = rows.filter(
        (r) =>
          r.username.toLowerCase().includes(q) ||
          r.email.toLowerCase().includes(q) ||
          r.phoneNo.toLowerCase().includes(q) ||
          String(r.userId).toLowerCase().includes(q)
      );
    }

    // 🚫 Remove ADMIN users
    rows = rows.filter((r) => r.role !== "ADMIN");

    const sorter = {
      "name-asc": (a, b) => a.username.localeCompare(b.username),
      "name-desc": (a, b) => b.username.localeCompare(a.username),
    }[sortBy];

    if (sorter) rows.sort(sorter);

    return rows;
  }, [customers, query, sortBy]);

  const totalPages = Math.ceil(filtered.length / rowsPerPage);
  const pageRows = filtered.slice(page * rowsPerPage, (page + 1) * rowsPerPage);

  const goPrev = () => setPage((p) => Math.max(p - 1, 0));
  const goNext = () => setPage((p) => Math.min(p + 1, totalPages - 1));

  // 🔹 Download CSV
  const downloadCSV = () => {
    const headers = ["User ID", "Username", "Phone", "Email", "Gender", "Location", "Role"];
    const rows = filtered.map((c) => [
      c.userId,
      c.username,
      c.phoneNo,
      c.email,
      c.gender,
      c.location,
      c.role,
    ]);

    let csvContent = [headers, ...rows].map((e) => e.join(",")).join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "customers.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

//   // 🔹 Download PDF
//   const downloadPDF = () => {
//     const doc = new jsPDF();
//     doc.text("Customer Details", 14, 15);

//     const headers = ["User ID", "Username", "Phone", "Email", "Gender", "Location", "Role"];
//     const rows = filtered.map((c) => [
//       c.userId,
//       c.username,
//       c.phoneNo,
//       c.email,
//       c.gender,
//       c.location,
//       c.role,
//     ]);

//     doc.autoTable({
//       head: [headers],
//       body: rows,
//       startY: 20,
//     });

//     doc.save("customers.pdf");
//   };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-black">
        <div className="text-center">
          <img
            src="https://c.tenor.com/Gw-jI11oSC8AAAAC/loading-now-loading.gif"
            alt="Loading..."
            className="mx-auto w-40 h-40"
          />
          <p className="mt-4 text-lg text-white">Loading...</p>
        </div>
      </div>
    );
  }

  return (
   <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 via-black to-gray-800 p-8">
  <div className="w-full max-w-6xl bg-gray-950 rounded-2xl shadow-2xl border border-yellow-500/30 p-6">
    
    {/* Header */}
    <h2 className="text-3xl font-extrabold tracking-widest text-yellow-400 text-center mb-6 drop-shadow-[0_0_10px_rgba(255,215,0,0.7)]">
      🎬 Customer Details 🍿
    </h2>

    {/* Search + Actions */}
    <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-6">
      <input
        type="text"
        placeholder="🔍 Search by name, email, or phone..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="w-72 px-4 py-2 rounded-lg border border-yellow-400/40 bg-gray-800 text-yellow-100 
                   placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-400"
      />
      <div className="flex gap-3">
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="px-3 py-2 rounded-lg border border-yellow-400/40 bg-gray-800 text-yellow-100"
        >
          <option value="name-asc">Sort by Name (A → Z)</option>
          <option value="name-desc">Sort by Name (Z → A)</option>
        </select>
        <button
          onClick={downloadCSV}
          className="px-4 py-2 bg-yellow-500 text-black font-bold rounded-lg shadow-md hover:bg-yellow-400 transition"
        >
          ⬇ Download CSV
        </button>
      </div>
    </div>

    {/* Table */}
    <div className="overflow-x-auto rounded-lg border border-yellow-400/30 shadow-lg">
      <table className="w-full text-left text-yellow-100">
        <thead className="bg-yellow-600 text-black text-lg">
          <tr>
            <th className="p-3">User ID</th>
            <th className="p-3">Username</th>
            <th className="p-3">Phone</th>
            <th className="p-3">Email</th>
            <th className="p-3">Gender</th>
            <th className="p-3">Location</th>
            <th className="p-3">Role</th>
          </tr>
        </thead>
        <tbody>
          {pageRows.map((c, i) => (
            <tr
              key={c.userId}
              className={`${
                i % 2 === 0 ? "bg-gray-900" : "bg-gray-800"
              } border-t border-yellow-500/20 hover:bg-yellow-500/20 hover:text-yellow-300 transition`}
            >
              <td className="p-3">{c.userId}</td>
              <td className="p-3">{c.username}</td>
              <td className="p-3">{c.phoneNo}</td>
              <td className="p-3">{c.email}</td>
              <td className="p-3">{c.gender}</td>
              <td className="p-3">{c.location}</td>
              <td className="p-3">{c.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Pagination */}
    <div className="flex justify-between items-center mt-6">
      <button
        onClick={goPrev}
        disabled={page === 0}
        className="px-4 py-2 bg-gray-800 text-yellow-400 border border-yellow-400 rounded-lg 
                   hover:bg-yellow-500 hover:text-black transition disabled:opacity-50"
      >
        ⏮ Prev
      </button>
      <span className="text-yellow-300 font-semibold">
        Page {page + 1} of {totalPages}
      </span>
      <button
        onClick={goNext}
        disabled={page + 1 >= totalPages}
        className="px-4 py-2 bg-gray-800 text-yellow-400 border border-yellow-400 rounded-lg 
                   hover:bg-yellow-500 hover:text-black transition disabled:opacity-50"
      >
        Next ⏭
      </button>
    </div>
  </div>
</div>
  );
}
