import React from "react";

type RatingStarsProps = {
  rating: number;  // value between 0 and 5
};

const RatingStars: React.FC<RatingStarsProps> = ({ rating }) => {
  const stars = Array.from({ length: 5 }, (_, i) => i < rating);

  return (
    <div className="flex">
      {stars.map((filled, i) => (
        <span key={i} className={filled ? "text-yellow-400" : "text-gray-300"}>
          ★
        </span>
      ))}
    </div>
  );
};

export default RatingStars;
