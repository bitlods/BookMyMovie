import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {
  Film,
  Clock,
  AlignLeft,
  Image as ImageIcon,
  PlusCircle,
  Calendar,
  Ticket,
} from "lucide-react";
import { MovieValidationSchema } from "../../formik/FormValication";
import { serverUrl } from "../../utils/Infos";

// ✅ API call
const addMovieApi = async (movieData) => {
  const token = localStorage.getItem("token");
  const response = await axios.post(
    `${serverUrl}api/admin/addMovie`,
    movieData,
    {
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    }
  );
  return response.data;
};

const Addmovies = () => {
  const navigate = useNavigate();

  const addMovieMutation = useMutation({
    mutationKey: ["add-movie"],
    mutationFn: addMovieApi,
    onSuccess: () => {
      toast.success("🎬 Movie added successfully!");
      setTimeout(() => navigate("/admin/view-movies"), 800);
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || "Failed to add movie");
    },
  });

  // 🎟 Ticket-style Input Field
  const TicketField = ({ name, placeholder, type = "text", icon: Icon }) => (
    <div className="relative mb-4 group">
      <div className="relative bg-black/50 border border-gray-600 rounded-lg shadow-md group-hover:shadow-indigo-500/50 transition-all duration-300">
        {/* Perforated Edges */}
        <span className="absolute -left-2 top-1/2 w-4 h-4 bg-black rounded-full border border-gray-700" />
        <span className="absolute -right-2 top-1/2 w-4 h-4 bg-black rounded-full border border-gray-700" />

        {/* Icon + Input */}
        <div className="flex items-center">
          {Icon && (
            <Icon className="ml-3 text-indigo-400 drop-shadow-[0_0_4px_rgba(99,102,241,0.8)]" size={18} />
          )}
          <Field
            name={name}
            type={type}
            placeholder={placeholder}
            className="w-full bg-transparent text-white placeholder-gray-400 pl-3 pr-3 py-2 text-sm focus:outline-none focus:ring-0"
          />
        </div>
      </div>
      <ErrorMessage name={name} component="div" className="text-red-400 text-xs mt-1" />
    </div>
  );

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
    "Mythology",
  ];

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
      {/* 🎥 Background Gradient + Spotlight */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-800" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_70%)]" />
      <div className="absolute inset-0 backdrop-blur-[2px]" />

      <Formik
        initialValues={{
          title: "",
          imageUrl: "",
          duration: "",
          showTime: "",
          language: "",
          genre: "",
          ticketprice: "",
          description: "",
          releaseDate: "",
        }}
        validationSchema={MovieValidationSchema}
        onSubmit={(values, { resetForm }) => {
          addMovieMutation.mutate(values);
          resetForm();
        }}
      >
        {({ values, setFieldValue }) => (
          <Form className="relative bg-white/10 backdrop-blur-xl p-8 rounded-2xl shadow-2xl w-[420px] border border-gray-600/40 hover:border-indigo-400/60 transition duration-300">
            {/* 🎬 Header */}
            <h2 className="text-center text-3xl font-extrabold mb-6 text-white tracking-wide flex items-center justify-center gap-2 drop-shadow-[0_0_6px_rgba(99,102,241,0.8)]">
              <Film size={26} className="text-indigo-400" /> Add New Movie
            </h2>

            {/* 🎟 Ticket Inputs */}
            <TicketField name="title" placeholder="Movie Title" icon={Film} />
            <TicketField name="imageUrl" placeholder="Image URL" icon={ImageIcon} />
            <TicketField name="duration" placeholder="Duration (Hours)" type="number" icon={Clock} />
            <TicketField name="ticketprice" placeholder="Ticket Price" type="number" icon={Ticket} />
            <TicketField name="releaseDate" type="date" placeholder="Release Date" icon={Calendar} />

            {/* ✅ Showtimes */}
            <div className="bg-black/40 p-3 rounded-xl border border-gray-700 shadow-inner mt-4">
              <h3 className="font-semibold text-indigo-300 mb-2">🎞 Select Showtimes</h3>
              {showTimes.map((time) => (
                <label key={time} className="flex items-center gap-2 text-gray-200 text-sm">
                  <input
                    type="checkbox"
                    value={time}
                    checked={values.showTime.split(", ").includes(time)}
                    onChange={(e) => {
                      let newValue = values.showTime ? values.showTime.split(", ") : [];
                      if (e.target.checked) newValue.push(time);
                      else newValue = newValue.filter((t) => t !== time);
                      setFieldValue("showTime", newValue.join(", "));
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
                    checked={values.language.split(", ").includes(lang)}
                    onChange={(e) => {
                      let newValue = values.language ? values.language.split(", ") : [];
                      if (e.target.checked) newValue.push(lang);
                      else newValue = newValue.filter((l) => l !== lang);
                      setFieldValue("language", newValue.join(", "));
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
                    checked={values.genre.split(", ").includes(g)}
                    onChange={(e) => {
                      let newValue = values.genre ? values.genre.split(", ") : [];
                      if (e.target.checked) newValue.push(g);
                      else newValue = newValue.filter((x) => x !== g);
                      setFieldValue("genre", newValue.join(", "));
                    }}
                    className="accent-indigo-500"
                  />
                  {g}
                </label>
              ))}
            </div>

            {/* 🎥 Description */}
            <div className="relative mt-4">
              <AlignLeft className="absolute left-3 top-3 text-indigo-400" size={18} />
              <Field
                as="textarea"
                name="description"
                rows="3"
                placeholder="Movie Description..."
                className="w-full pl-10 pr-3 py-2 text-sm bg-black/40 text-white border border-gray-600 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
              />
              <ErrorMessage name="description" component="p" className="text-xs text-red-400 mt-1" />
            </div>

            {/* 🎬 Submit */}
            <button
              type="submit"
              disabled={addMovieMutation.isLoading}
              className="mt-6 w-full flex items-center justify-center gap-2 py-3 text-sm bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-purple-600 hover:to-indigo-500 text-white font-semibold rounded-xl shadow-lg hover:shadow-indigo-400/50 transition-all duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {addMovieMutation.isLoading ? "⏳ Adding..." : <><PlusCircle size={18} /> Add Movie</>}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default Addmovies;
