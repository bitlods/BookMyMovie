import React, { useState, useEffect } from "react";
import axios from "axios";
import { jwtDecode } from "jwt-decode";
import { serverUrl } from "../utils/Infos";
import {
  User,
  Mail,
  Phone,
  MapPin,
  Edit,
  Save,
  X,
  Shield,
  UserRound,
} from "lucide-react";
import Navbar from "../components/Navbar";

export default function MyProfile() {
  // 🔑 Decode token
  const token = localStorage.getItem("token");
  const decoded = token ? jwtDecode(token) : null;

  // Default values from JWT
  const decodedDefaults = {
    userId: decoded?.userId ?? "",
    username: decoded?.username ?? "",
    phoneNo: decoded?.phoneNo ?? decoded?.PhoneNo ?? "",
    email: decoded?.email ?? "",
    gender: decoded?.gender ?? "",
    location: decoded?.location ?? "",
    role: decoded?.role ?? "",
  };

  // State
  const [profile, setProfile] = useState(null);
  const [formData, setFormData] = useState(decodedDefaults);
  const [editField, setEditField] = useState(null);

  // 🔄 Fetch profile from API once token changes
  useEffect(() => {
    if (!token) return;

    let userId = decoded?.userId;
    if (!userId) return;

    axios.get(`${serverUrl}auth/users/${userId}`, {
      })
      .then((res) => {
        const data = res.data || {};
        const normalized = {
          userId: data.userId ?? "",
          username: data.username ?? "",
          phoneNo: data.phoneNo ?? data.phone_no ?? "",
          email: data.email ?? "",
          gender: data.gender ?? "",
          location: data.location ?? "",
          role: data.role ?? "",
        };

        setProfile(normalized);
        setFormData(normalized);
      })
      .catch((err) => console.error("❌ Error fetching profile:", err));
  }, [token]);

  // ✏️ Handle input change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 💾 Save changes
  const handleSave = () => {axios.post(`${serverUrl}auth/users/${decoded?.userId}`, formData, {

      })
      .then((res) => {
        const updated = {
          userId: res.data.userId ?? "",
          username: res.data.username ?? "",
          phoneNo: res.data.phoneNo ?? res.data.phone_no ?? "",
          email: res.data.email ?? "",
          gender: res.data.gender ?? "",
          location: res.data.location ?? "",
          role: res.data.role ?? "",
        };
        setProfile(updated);
        setFormData(updated);
        setEditField(null);
      })
      .catch((err) => console.error("❌ Error updating profile:", err));
  };

  // ❌ Cancel edit
  const handleCancel = () => {
    setFormData(profile || decodedDefaults);
    setEditField(null);
  };

  // ✅ Merge values (JWT → API → edits), safe string conversion
  const mergeValues = (keys) =>
    keys.reduce((acc, key) => {
      const valForm = formData?.[key];
      const valProfile = profile?.[key];
      const valDefault = decodedDefaults?.[key];

      acc[key] =
        (typeof valForm === "string" && valForm.trim() !== "" ? valForm : null) ||
        (typeof valProfile === "string" && valProfile.trim() !== "" ? valProfile : null) ||
        (typeof valDefault === "string" && valDefault.trim() !== "" ? valDefault : null) ||
        String(valForm ?? valProfile ?? valDefault ?? ""); // fallback → always string

      return acc;
    }, {});

  const display = mergeValues([
    "userId",
    "username",
    "phoneNo",
    "email",
    "gender",
    "location",
    "role",
  ]);

  const initials = display.username
    ? display.username
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U";

  return (
    <div className="relative flex flex-col min-h-screen bg-gradient-to-br from-gray-900 via-indigo-900 to-black text-white">
      {display.role === "USER" && (
        <>
          <Navbar />
          <div className="h-10 bg-transparent"></div>
        </>
      )}

      {/* Background cinematic effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-indigo-950/40 to-transparent pointer-events-none" />

      {/* Profile Card */}
      <div className="relative flex justify-center items-center flex-1 p-4">
        <div className="w-full max-w-md backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-6 space-y-6">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="text-2xl font-extrabold tracking-wide text-indigo-300 drop-shadow-lg">
              My Profile
            </h2>

            {/* Avatar */}
            <div className="flex justify-center -mt-10 mb-3">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 via-purple-600 to-pink-500 
                flex items-center justify-center text-xl font-bold text-white shadow-lg border-4 border-white/20">
                {initials}
              </div>
            </div>
            <p className="text-gray-400 text-xs">Manage your account details</p>
          </div>

          {/* Profile Details */}
          <div className="space-y-3">
            {[
              { icon: <User />, label: "username", value: display.username },
              { icon: <Phone />, label: "phoneNo", value: display.phoneNo },
              { icon: <Mail />, label: "email", value: display.email },
              { icon: <UserRound />, label: "gender", value: display.gender },
              { icon: <MapPin />, label: "location", value: display.location },
              { icon: <Shield />, label: "role", value: display.role }, // ✅ Read-only
            ].map((field, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between bg-white/5 hover:bg-white/10 transition rounded-lg p-3"
              >
                <div className="flex items-center space-x-2 w-full">
                  <span className="text-indigo-400">{field.icon}</span>
                  {editField === field.label && field.label !== "role" ? (
                    <input
                      type="text"
                      name={field.label}
                      value={formData[field.label] ?? ""}
                      onChange={handleChange}
                      className="w-full bg-transparent border-b border-indigo-400 text-white px-1 focus:outline-none text-sm"
                    />
                  ) : (
                    <p className="text-white text-sm font-medium">
                      {field.value ?? ""}
                    </p>
                  )}
                </div>

                {/* Action Buttons */}
                {field.label !== "role" && (
                  <div className="flex space-x-1">
                    {editField === field.label ? (
                      <>
                        <button
                          onClick={handleSave}
                          className="text-green-400 hover:text-green-500"
                        >
                          <Save className="w-4 h-4" />
                        </button>
                        <button
                          onClick={handleCancel}
                          className="text-red-400 hover:text-red-500"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </>
                    ) : (
                      <button
                        onClick={() => setEditField(field.label)}
                        className="text-indigo-300 hover:text-indigo-500"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="pt-2 text-center text-xs text-gray-400">
            Logged in as:{" "}
            <span className="font-semibold text-indigo-300">{display.role}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
