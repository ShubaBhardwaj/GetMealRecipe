import { useEffect, useState } from 'react'
import MealCard from './components/MealCard'

function App() {
  const [page, setPage] = useState(1)
  const [meals, setMeals] = useState([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchMeals = async () => {
      setLoading(true);
      const url = `https://api.freeapi.app/api/v1/public/meals?page=${page}`;
      const options = {method: 'GET', headers: {accept: 'application/json'}};

      try {
        const response = await fetch(url, options);
        const meal_fetch = await response.json();
        console.log(meal_fetch.data.data);
        setMeals(meal_fetch.data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchMeals();
  }, [page])

  return (
    <div className="app-container">
      <header className="header">
        <h1>Delicious Meals</h1>
        <p>Discover recipes from around the world</p>
      </header>

      {loading ? (
        <div className="loading">Loading meals...</div>
      ) : (
        <div className="meals-grid">
          {meals && meals.map((meal) => (
            <MealCard key={meal.id} meal={meal} />
          ))}
        </div>
      )}

      <div className="pagination">
        <button 
          className="pagination-btn" 
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={page === 1}
        >
          Previous
        </button>
        <span className="page-info">Page {page}</span>
        <button 
          className="pagination-btn" 
          onClick={() => setPage(p => p + 1)}
          disabled={!meals || meals.length === 0}
        >
          Next
        </button>
      </div>
    </div>
  )
}

export default App
