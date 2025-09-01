import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { serverUrl } from "../../utils/Infos";
import { Button } from "@/components/ui/button";
import toast from "react-hot-toast";
const showTimes = [
  "7:30 AM - 10:30 AM",
  "1:30 PM - 4:30 PM",
  "7:30 PM - 10:30 PM",
];

const languages = [
  "Kannada",
  "English",
  "Hindi",
  "Malayalam",
  "Tamil",
  "Telugu",
];

const genres = [
  "Action",
  "Comedy",
  "Drama",
  "Horror",
  "Romance",
  "Thriller",
  "Sci-Fi",
  "Fantasy",
  "Crime",
];

const EditMovies = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    description: "",
    duration: "",
    genre: "",
    language: "",
    showTime: "",
    rating: "",
    imageUrl: "",
  });

  useEffect(() => {
    const fetchMovie = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${serverUrl}api/admin/movies/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setForm(res.data);
      } catch (err) {
        console.error("Error fetching movie:", err);
      }
    };
    fetchMovie();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await axios.put(`${serverUrl}api/admin/updateMovie`, form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Movie updated successfully!");
      navigate("/admin/view-movies");
    // eslint-disable-next-line no-unused-vars
    } catch (err) {
      //console.error("Error updating movie:", err);
      toast.error("Failed to update movie.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-lg">
        <h2 className="text-2xl font-bold mb-6 text-center">🎬 Edit Movie</h2>
        <form onSubmit={handleSubmit} className="space-y-4">

          {/* ✅ Title */}
          <div>
            <label className="block text-sm mb-1">Title</label>
            <input
              type="text"
              name="title"
              value={form.title}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* ✅ Description */}
          <div>
            <label className="block text-sm mb-1">Description</label>
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              rows={3}
              className="w-full px-3 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* ✅ Duration */}
          <div>
            <label className="block text-sm mb-1">Duration</label>
            <input
              type="text"
              name="duration"
              value={form.duration}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* ✅ Showtimes */}
          <div className="bg-black/40 p-3 rounded-xl border border-gray-700 shadow-inner mt-4">
            <h3 className="font-semibold text-indigo-300 mb-2">🎞 Select Showtimes</h3>
            {showTimes.map((time) => (
              <label key={time} className="flex items-center gap-2 text-gray-200 text-sm">
                <input
                  type="checkbox"
                  value={time}
                  checked={form.showTime?.split(", ").includes(time)}
                  onChange={(e) => {
                    let newValue = form.showTime ? form.showTime.split(", ") : [];
                    if (e.target.checked) newValue.push(time);
                    else newValue = newValue.filter((t) => t !== time);
                    setForm({ ...form, showTime: newValue.join(", ") });
                  }}
                  className="accent-indigo-500"
                />
                {time}
              </label>
            ))}
          </div>

          {/* ✅ Languages */}
          <div className="bg-black/40 p-3 rounded-xl border border-gray-700 shadow-inner mt-4">
            <h3 className="font-semibold text-indigo-300 mb-2">🌐 Select Languages</h3>
            {languages.map((lang) => (
              <label key={lang} className="flex items-center gap-2 text-gray-200 text-sm">
                <input
                  type="checkbox"
                  value={lang}
                  checked={form.language?.split(", ").includes(lang)}
                  onChange={(e) => {
                    let newValue = form.language ? form.language.split(", ") : [];
                    if (e.target.checked) newValue.push(lang);
                    else newValue = newValue.filter((l) => l !== lang);
                    setForm({ ...form, language: newValue.join(", ") });
                  }}
                  className="accent-indigo-500"
                />
                {lang}
              </label>
            ))}
          </div>

          {/* ✅ Genres */}
          <div className="bg-black/40 p-3 rounded-xl border border-gray-700 shadow-inner mt-4">
            <h3 className="font-semibold text-indigo-300 mb-2">🎭 Select Genres</h3>
            {genres.map((g) => (
              <label key={g} className="flex items-center gap-2 text-gray-200 text-sm">
                <input
                  type="checkbox"
                  value={g}
                  checked={form.genre?.split(", ").includes(g)}
                  onChange={(e) => {
                    let newValue = form.genre ? form.genre.split(", ") : [];
                    if (e.target.checked) newValue.push(g);
                    else newValue = newValue.filter((x) => x !== g);
                    setForm({ ...form, genre: newValue.join(", ") });
                  }}
                  className="accent-indigo-500"
                />
                {g}
              </label>
            ))}
          </div>

          {/* ✅ Rating */}
          <div>
            <label className="block text-sm mb-1">Rating</label>
            <input
              type="text"
              name="rating"
              value={form.rating}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* ✅ Image URL */}
          <div>
            <label className="block text-sm mb-1">Image URL</label>
            <input
              type="text"
              name="imageUrl"
              value={form.imageUrl}
              onChange={handleChange}
              className="w-full px-3 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700">
            Save Changes
          </Button>
        </form>
      </div>
    </div>
  );
};

export default EditMovies;
