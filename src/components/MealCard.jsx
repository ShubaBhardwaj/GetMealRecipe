import React, { useState } from 'react';
import MealModal from './MealModal';

const MealCard = ({ meal }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Parse tags if available
  const tags = meal.strTags ? meal.strTags.split(',').filter(Boolean) : [];

  return (
    <div className="meal-card">
      <div className="meal-image-container">
        <img 
          src={meal.strMealThumb} 
          alt={meal.strMeal} 
          className="meal-image"
          loading="lazy"
        />
        {meal.strCategory && (
          <span className="meal-category-badge">{meal.strCategory}</span>
        )}
      </div>
      
      <div className="meal-content">
        <h3 className="meal-title">{meal.strMeal}</h3>
        
        {meal.strArea && (
          <div className="meal-area">
            🌍 {meal.strArea} Origin
          </div>
        )}
        
        {tags.length > 0 && (
          <div className="meal-tags">
            {tags.slice(0, 3).map((tag, index) => (
              <span key={index} className="meal-tag">#{tag.trim()}</span>
            ))}
          </div>
        )}

        <div className="meal-actions">
          {meal.strYoutube && (
            <a 
              href={meal.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline"
            >
              ▶ Video
            </a>
          )}
          <button 
            className="btn btn-primary"
            onClick={() => setIsModalOpen(true)}
          >
            Recipe
          </button>
        </div>
      </div>

      {isModalOpen && (
        <MealModal meal={meal} onClose={() => setIsModalOpen(false)} />
      )}
    </div>
  );
};

export default MealCard;
