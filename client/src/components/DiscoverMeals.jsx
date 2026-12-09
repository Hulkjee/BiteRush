import { useState, useEffect } from 'react'

function DiscoverMeals() {
    const [meal, setMeal] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')

    // Fetch a random meal from the backend
    async function fetchMeal() {
        setLoading(true)
        setError('')

        try {
            const response = await fetch(
                'http://localhost:5001/api/meals/random'
            )

            if (!response.ok) {
                throw new Error('Unable to load meal.')
            }

            const data = await response.json()
            setMeal(data)

        } catch (error) {
            setError('Unable to load meal. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    // Load a meal when the page opens
    useEffect(() => {
        fetchMeal()
    }, [])

    return (
        <section className="discover-section">
            <h2>Discover New Meals</h2>
            <p>Explore different meals from around the world.</p>

            {loading && <p>Loading meal...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && meal && (
                <div className="discover-card">
                    <img src={meal.image} alt={meal.name} />

                    <div className="discover-info">
                        <h3>{meal.name}</h3>
                        <p>Category: {meal.category}</p>
                        <p>Cuisine: {meal.cuisine}</p>
                    </div>
                </div>
            )}

            <button
                className="discover-btn"
                onClick={fetchMeal}
                disabled={loading}
            >
                Discover Another Meal
            </button>

            <p className="api-credit">
                Powered by TheMealDB
            </p>
        </section>
    )
}

export default DiscoverMeals