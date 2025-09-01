import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { Pencil, Trash2, Ticket, Clock, Star } from "lucide-react";
import Navbar from "../components/Navbar";
import { serverUrl } from "../utils/Infos";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
const ViewMovies = ({ role }) => {
  const [page, setPage] = useState(0);
  const [expanded, setExpanded] = useState({});
  const [search, setSearch] = useState("");
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const fetchMovies = async ({ queryKey }) => {
    const [_key, page] = queryKey;
    const token = localStorage.getItem("token");
    const res = await axios.get(
      `${serverUrl}api/movies/allmovie?page=${page}&size=6`,
      { headers: { Authorization: `Bearer ${token}` } }
    );
    return res.data;
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this movie?")) return;
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${serverUrl}api/admin/movies/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      toast.success("Movie deleted successfully!");
      queryClient.invalidateQueries(["movies"]);
    } catch (err) {
      console.error("Error deleting movie:", err);
      toast.error("Failed to delete movie");
    }
  };

  const { data, isLoading, isError } = useQuery({
    queryKey: ["movies", page],
    queryFn: fetchMovies,
    keepPreviousData: true,
  });

  if (isLoading) return <p className="text-center mt-8">Loading movies...</p>;
  if (isError)
    return (
      <p className="text-center mt-8 text-red-500">Error loading movies</p>
    );

  const movies = data?.content ?? [];

  const filteredMovies = movies.filter((movie) =>
    [movie.title, movie.genre, movie.language]
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const toggleExpand = (id) => {
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="min-h-screen bg-gray-900">
      {role === "USER" && (
        <>
          <Navbar />
          <div className="h-12 bg-gray-900"></div>
        </>
      )}

      <div className="p-6">
        <h2 className="text-3xl font-bold mb-6 text-center text-white">
          🎬 Movies List
        </h2>

        {/* 🔍 Search Bar */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search by title, genre, or language..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full max-w-md px-4 py-2 rounded-lg border border-gray-600 bg-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        {/* Movies Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {filteredMovies.length > 0 ? (
            filteredMovies.map((movie, index) => {
              const isExpanded = expanded[movie.movieId];
              return (
                <div
                  key={movie.movieId ?? `${movie.title}-${index}`}
                  className="relative bg-gray-800 rounded-3xl overflow-hidden shadow-xl transform transition duration-300 hover:scale-105 hover:shadow-2xl"
                >
                  {/* Poster */}
                  <div className="relative aspect-[3/3] w-full overflow-hidden rounded-t-3xl">
                    <img
                      src={movie.imageUrl || "/placeholder.png"}
                      alt={movie.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute bottom-0 inset-x-0 h-24 bg-gradient-to-t from-black/70 to-transparent"></div>

                    {role === "USER" && (
                      <div className="absolute inset-0 flex items-end justify-center p-4 opacity-0 hover:opacity-100 transition-opacity duration-[300ms]">
                        <Button
                          onClick={() => navigate(`/bookings/${movie.movieId}`)}
                          className="bg-blue-600 hover:bg-blue-700 text-white w-full flex items-center justify-center gap-2 rounded-lg"
                        >
                          <Ticket size={16} /> Book Now
                        </Button>
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <h3 className="text-xl font-bold text-white mb-2">
                      {movie.title}
                    </h3>

                    <div className="flex flex-wrap items-center gap-4 text-gray-300 text-sm mb-3">
                      <span className="flex items-center gap-1">
                        <Clock size={14} /> {movie.duration} Hours
                      </span>

                      {/* Showtimes */}
                      <div className="flex flex-wrap gap-2">
                        {movie.showTime?.split(",").map((time, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 text-xs bg-indigo-600 text-white rounded-md"
                          >
                            {time.trim()}
                          </span>
                        ))}
                      </div>

                      {/* Languages */}
                      <div className="flex flex-wrap gap-2">
                        {movie.language?.split(",").map((lang, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 text-xs bg-green-600 text-white rounded-md"
                          >
                            {lang.trim()}
                          </span>
                        ))}
                      </div>

                      {/* Genres */}
                      <div className="flex flex-wrap gap-2">
                        {movie.genre?.split(",").map((g, idx) => (
                          <span
                            key={idx}
                            className="px-2 py-1 text-xs bg-pink-600 text-white rounded-md"
                          >
                            {g.trim()}
                          </span>
                        ))}
                      </div>

                      {movie.rating && (
                        <span className="flex items-center gap-1">
                          <Star size={14} className="text-yellow-400" />{" "}
                          {movie.rating}
                        </span>
                      )}
                    </div>

                    <p
                      className={`text-gray-300 text-sm mb-4 ${
                        isExpanded ? "" : "line-clamp-1"
                      }`}
                    >
                      {movie.description}
                    </p>
                    {movie.description?.length > 10 && (
                      <button
                        onClick={() => toggleExpand(movie.movieId)}
                        className="text-blue-400 text-sm hover:underline"
                      >
                        {isExpanded ? "Show less" : "Read more"}
                      </button>
                    )}

                    {role === "ADMIN" && (
                      <div className="flex gap-3 mt-4">
                        <Button
                          onClick={() =>
                            navigate(`/admin/edit-movie/${movie.movieId}`)
                          }
                          className="flex-1 flex items-center justify-center gap-2 bg-yellow-500 hover:bg-yellow-600"
                        >
                          <Pencil size={16} /> Edit
                        </Button>
                        <Button
                          onClick={() => handleDelete(movie.movieId)}
                          className="flex-1 flex items-center justify-center gap-2 bg-red-600 hover:bg-red-700"
                        >
                          <Trash2 size={16} /> Delete
                        </Button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          ) : (
            <p className="col-span-full text-center text-gray-400">
              No movies found
            </p>
          )}
        </div>

        {/* Pagination */}
        <div className="flex justify-center mt-8 space-x-4">
          <Button
            disabled={page === 0}
            onClick={() => setPage((old) => Math.max(old - 1, 0))}
          >
            Previous
          </Button>
          <Button
            disabled={data?.last}
            onClick={() => setPage((old) => old + 1)}
          >
            Next
          </Button>
        </div>

        <p className="text-center mt-2 text-white">Page {page + 1}</p>
      </div>
    </div>
  );
};

export default ViewMovies;
