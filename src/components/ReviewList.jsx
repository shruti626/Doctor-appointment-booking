import React from 'react';
import { Star } from 'lucide-react';
import './ReviewList.css';

const ReviewList = ({ reviews }) => {
  if (!reviews || reviews.length === 0) {
    return <p className="no-reviews">No reviews yet for this doctor.</p>;
  }

  return (
    <div className="review-list">
      {reviews.map((review) => (
        <div key={review.id} className="review-card glass animate-fade-in">
          <div className="review-header">
            <h4 className="reviewer-name">{review.patient}</h4>
            <div className="review-rating">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star 
                  key={i} 
                  size={14} 
                  fill={i < review.rating ? "var(--warning-color)" : "transparent"} 
                  color={i < review.rating ? "var(--warning-color)" : "var(--border-color)"}
                />
              ))}
            </div>
          </div>
          <p className="review-comment">{review.comment}</p>
          <span className="review-date">{new Date(review.date).toLocaleDateString()}</span>
        </div>
      ))}
    </div>
  );
};

export default ReviewList;
