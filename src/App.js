import React, { useState } from "react";
import "./style.css"; // import styles

function App() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [hasSearched, setHasSearched] = useState(false);

  const searchBooks = async (e) => {
    e.preventDefault();
    if (!query) return;

    setLoading(true);
    setError("");
    setHasSearched(true);
    setBooks([]);

    try {
      const res = await fetch(`https://openlibrary.org/search.json?title=${query}`);
      if (!res.ok) throw new Error("Network error");
      const data = await res.json();

      if (data.docs.length === 0) {
        setError("No books found. Try another title.");
      } else {
        const validBooks = data.docs.filter((b) => b.title && b.author_name);
        setBooks(validBooks.slice(0, 50));
      }
    } catch (err) {
      setError("⚠️ Failed to fetch books. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const WelcomeMessage = () => (
    <div className="message-container">
      <p>Start your literary journey. Search for a book to begin.</p>
    </div>
  );

  const Loader = () => (
    <div className="message-container">
      <svg className="spinner" viewBox="0 0 50 50">
        <circle className="path" cx="25" cy="25" r="20" fill="none" strokeWidth="5"></circle>
      </svg>
      <p>Searching for great reads...</p>
    </div>
  );

  return (
    <div className="app-container">
      <header className="header-section">
        <h1 className="title">📚 Book Explorer</h1>
        <p className="subtitle">Discover your next adventure. Find any book by its title.</p>
      </header>

      <form onSubmit={searchBooks} className="search-form">
        <div className="search-bar">
          <input
            type="text"
            placeholder="e.g., The Lord of the Rings"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search for a book"
          />
          <button type="submit" disabled={loading}>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            <span>Search</span>
          </button>
        </div>
      </form>

      {error && <p className="error">{error}</p>}

      {loading ? (
        <Loader />
      ) : (
        <>
          {!hasSearched && <WelcomeMessage />}
          <div className="results-grid">
            {books.map((book) => (
              <div key={book.key} className="book-card">
                <div className="book-cover">
                  {book.cover_i ? (
                    <img
                      src={`https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`}
                      alt={`${book.title} cover`}
                    />
                  ) : (
                    <div className="no-image-placeholder">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="24"
                        height="24"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
                        <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
                      </svg>
                      <span>No Cover Available</span>
                    </div>
                  )}
                </div>
                <div className="book-info">
                  <h2>{book.title}</h2>
                  <p className="author">by {book.author_name?.join(", ") || "Unknown Author"}</p>
                  <p className="year">First published: {book.first_publish_year || "N/A"}</p>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

export default App;
