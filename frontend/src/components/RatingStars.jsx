import { Star } from 'lucide-react';
import { useState } from 'react';

const RatingStars = ({ rating = 0, onRate, interactive = false }) => {
  const [hoveredStar, setHoveredStar] = useState(0);

  const renderStars = () => {
    const stars = [];
    const displayRating = hoveredStar || rating;

    for (let i = 1; i <= 5; i++) {
      stars.push(
        <button
          key={i}
          type="button"
          onClick={() => interactive && onRate(i)}
          onMouseEnter={() => interactive && setHoveredStar(i)}
          onMouseLeave={() => interactive && setHoveredStar(0)}
          disabled={!interactive}
          className={interactive ? 'cursor-pointer transition-transform hover:scale-110' : 'cursor-default'}
        >
          <Star
            className={`h-6 w-6 ${
              i <= displayRating
                ? 'fill-yellow-400 text-yellow-400'
                : 'fill-gray-300 text-gray-300'
            }`}
          />
        </button>
      );
    }
    return stars;
  };

  return (
    <div className="flex items-center gap-1">
      {renderStars()}
      {rating > 0 && !interactive && (
        <span className="ml-2 text-gray-600">({rating})</span>
      )}
    </div>
  );
};

export default RatingStars;
