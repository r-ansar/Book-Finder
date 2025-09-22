import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite } from "../features/favoritesSlice";
import { Heart } from "lucide-react";
import RatingStars from "./RatingStars"; // TypeScript component

function BookCard({ book }) {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites);

  const isFavorite = favorites.some((fav) => fav.id === book.id);
  const info = book.volumeInfo;
  const rating = Math.round(info.averageRating || 0);

  return (
    <div className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col">
      {/* Image */}
        <div className="relative w-full h-64 flex items-center justify-center bg-gray-100">
        <img
            src={info.imageLinks?.thumbnail || "/placeholder.jpg"}
            alt={info.title}
            className="max-h-full max-w-full object-contain"
        />

        {/* Favorite Button */}
        <button
            onClick={() =>
            isFavorite
                ? dispatch(removeFavorite(book.id))
                : dispatch(addFavorite(book))
            }
            className={`absolute top-3 right-3 p-2 rounded-full shadow-md transition ${
            isFavorite ? "bg-red-500 text-white" : "bg-white text-gray-700"
            }`}
        >
            <Heart size={18} fill={isFavorite ? "white" : "none"} />
        </button>
        </div>


      {/* Content */}
      <div className="flex flex-col flex-1 p-4">
        <h2 className="font-bold text-lg text-gray-900 line-clamp-1">
          {info.title}
        </h2>
        <p className="text-sm text-gray-500 mb-2 line-clamp-1">
          {info.authors?.join(", ") || "Unknown Author"}
        </p>

        {/* Rating (TypeScript Component) */}
        <RatingStars rating={rating} />

        {/* Description */}
        <p className="text-sm text-gray-700 mt-2 line-clamp-3 flex-1">
          {info.description || "No description available."}
        </p>

        {/* Preview Button */}
        <a
          href={info.previewLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex items-center justify-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl shadow transition"
        >
          Preview Book
        </a>
      </div>
    </div>
  );
}

export default BookCard;
