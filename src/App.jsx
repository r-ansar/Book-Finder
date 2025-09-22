import React, { useState } from 'react';
import SearchBar from './components/SearchBar';
import BookCard from './components/BookCard';
import FavoritesList from './components/FavoritesList';

function App() {
  const [books, setBooks] = useState([]);

  const handleSearch = async (query) => {
    if (!query) return;
    const res = await fetch(
      `https://www.googleapis.com/books/v1/volumes?q=${query}`
    );
    const data = await res.json();
    setBooks(data.items || []);
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-center mb-6">📚 Book Finder</h1>
      <SearchBar onSearch={handleSearch} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
      <FavoritesList />
    </div>
  );
}

export default App;
