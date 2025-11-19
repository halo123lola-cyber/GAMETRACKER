import React from 'react';
import { motion } from 'framer-motion';

const StarRating = ({ rating, onRatingChange, displayOnly = false }) => {
    const [hoverRating, setHoverRating] = React.useState(0);

    const handleClick = (index) => {
        if (!displayOnly && onRatingChange) {
            onRatingChange(index + 1);
        }
    };

    const handleMouseEnter = (index) => {
        if (!displayOnly) {
            setHoverRating(index + 1);
        }
    };

    const handleMouseLeave = () => {
        if (!displayOnly) {
            setHoverRating(0);
        }
    };

    const currentRating = hoverRating || rating;

    return (
        <div className="star-rating">
            {[...Array(5)].map((_, index) => (
                <motion.span
                    key={index}
                    className={`star-icon ${index < currentRating ? 'selected' : ''} ${displayOnly ? 'display-only' : ''}`}
                    onClick={() => handleClick(index)}
                    onMouseEnter={() => handleMouseEnter(index)}
                    onMouseLeave={handleMouseLeave}
                    whileHover={!displayOnly ? { scale: 1.2 } : {}}
                    whileTap={!displayOnly ? { scale: 0.9 } : {}}
                >
                    ★
                </motion.span>
            ))}
        </div>
    );
};

export default StarRating;