import React, { useState } from 'react';

export default function App() {
  const [query, setQuery] = useState('');
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);

  // Fetch books from Open Library
  const searchBooks = async () => {
    if (!query) return;
    setLoading(true);
    try {
      const res = await fetch(
        `https://openlibrary.org/search.json?title=${query}`
      );
      const data = await res.json();
      setBooks(data.docs.slice(0, 10)); // Show top 10 results
    } catch (error) {
      console.error('Error fetching books:', error);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold text-center mb-6 text-blue-600">
        📚 Book Finder
      </h1>

      {/* Search Box */}
      <div className="flex justify-center mb-6">
        <input
          type="text"
          placeholder="Search by book title..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="px-4 py-2 w-80 border rounded-l-lg focus:outline-none"
        />
        <button
          onClick={searchBooks}
          className="bg-blue-500 text-white px-4 py-2 rounded-r-lg hover:bg-blue-600"
        >
          Search
        </button>
      </div>

      {/* Loading */}
      {loading && <p className="text-center">Loading...</p>}

      {/* Book Results */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {books.map((book, index) => (
          <div
            key={index}
            className="bg-white p-4 rounded-xl shadow hover:shadow-lg transition"
          >
            {book.cover_i ? (
              <img
                src={`https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`}
                alt={book.title}
                className="w-full h-60 object-cover rounded-lg mb-3"
              />
            ) : (
              <div className="w-full h-60 bg-gray-300 flex items-center justify-center rounded-lg mb-3">
                <span>No Image</span>
              </div>
            )}
            <h2 className="font-bold text-lg">{book.title}</h2>
            <p className="text-sm text-gray-600">
              Author: {book.author_name ? book.author_name.join(', ') : 'N/A'}
            </p>
            <p className="text-sm text-gray-600">
              First Published: {book.first_publish_year || 'Unknown'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
