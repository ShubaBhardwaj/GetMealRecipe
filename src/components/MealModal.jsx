import React from 'react';
import { createPortal } from 'react-dom';

const MealModal = ({ meal, onClose }) => {
  if (!meal) return null;

  // Extract ingredients and measures
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ingredient = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    
    if (ingredient && ingredient.trim() !== '') {
      ingredients.push({
        name: ingredient,
        quantity: measure ? measure.trim() : ''
      });
    }
  }

  // Prevent clicks inside the modal content from closing the modal
  const handleContentClick = (e) => {
    e.stopPropagation();
  };

  const modalContent = (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content-box" onClick={handleContentClick}>
        <div className="modal-header">
          <h2>{meal.strMeal}</h2>
          <button className="modal-close-btn" onClick={onClose}>&times;</button>
        </div>
        
        <div className="modal-body">
          <div className="modal-section">
            <h3>Ingredients</h3>
            <ul className="ingredients-list">
              {ingredients.map((item, index) => (
                <li key={index}>
                  <span className="ingredient-name">{item.name}</span>
                  <span className="ingredient-quantity">{item.quantity}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="modal-section">
            <h3>Instructions</h3>
            <p className="instructions-text">{meal.strInstructions}</p>
          </div>
        </div>
        
        <div className="modal-footer" style={{ gap: '1rem' }}>
          {meal.strSource && (
            <a 
              href={meal.strSource} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-outline"
            >
              📖 Read Post
            </a>
          )}
          {meal.strYoutube && (
            <a 
              href={meal.strYoutube} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn btn-primary"
            >
              ▶ Watch Video
            </a>
          )}
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};


export default MealModal;
