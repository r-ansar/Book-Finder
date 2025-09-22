import React from 'react';
import { useSelector } from 'react-redux';

function FavoritesList() {
  const favorites = useSelector((state) => state.favorites);

  if (favorites.length === 0) return null;

  return (
    <div className="mt-8">
      <h2 className="text-xl font-bold mb-2">⭐ Favorites</h2>
      <ul className="space-y-2">
        {favorites.map((book) => (
          <li key={book.id} className="border-b pb-1">
            {book.volumeInfo.title}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FavoritesList;
