import { useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query) return;
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
      const data = await res.json();
      setBooks(data.docs.slice(0, 20));
    } catch (err) {
      setError("⚠️ Failed to fetch books. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex flex-col items-center p-6">
      {/* Header Section */}
      <div className="mt-20 text-center">
        <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-purple-600">
          📚 Book Explorer
        </h1>
        <p className="text-gray-600 italic mt-2 text-sm">
          “Find your next adventure between the pages.”
        </p>
      </div>

      {/* Search Bar */}
      <form
        onSubmit={searchBooks}
        className="flex items-center gap-2 w-full max-w-xl mt-8 bg-white/70 backdrop-blur-lg rounded-full shadow-lg border border-white/60 p-2 hover:shadow-xl transition-all duration-300"
      >
        <input
          type="text"
          placeholder="🔎 Search books by title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="flex-1 bg-transparent outline-none px-4 py-2 text-gray-700 placeholder-gray-500"
        />
        <button
          type="submit"
          className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-full font-semibold hover:scale-105 hover:shadow-lg hover:from-blue-600 hover:to-purple-600 transition-all duration-200"
        >
          Search
        </button>
      </form>

      {/* Loading / Error */}
      {loading && (
        <p className="text-center text-gray-600 mt-6 animate-pulse">
          🔍 Searching books...
        </p>
      )}
      {error && <p className="text-center text-red-500 mt-6">{error}</p>}

      {/* Results Section */}
      <div className="mt-10 grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 w-full max-w-6xl">
        {books.map((book, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.04 }}
            className="bg-white/80 backdrop-blur-md border border-purple-100 shadow-md rounded-2xl overflow-hidden hover:shadow-xl transition-transform duration-300"
          >
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="w-full h-56 object-cover border-b border-purple-100"
              />
            ) : (
              <div className="w-full h-56 bg-gradient-to-r from-purple-100 to-blue-100 flex items-center justify-center text-gray-500 border-b border-purple-100">
                No Image
              </div>
            )}
            <div className="p-4">
              <h2 className="font-semibold text-lg text-gray-800 truncate">{book.title}</h2>
              <p className="text-sm text-gray-600 mt-1">
                {book.author_name?.join(", ") || "Unknown Author"}
              </p>
              <p className="text-xs text-gray-500 mt-1 border-t border-gray-200 pt-2">
                📅 First published: {book.first_publish_year || "N/A"}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export default App;
