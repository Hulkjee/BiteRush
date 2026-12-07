import { useParams, Link } from 'react-router-dom'
import meals from '../data/meals'
import Categories from './Categories'

function Menu({ addToCart }) {
    const { category } = useParams()

    // Filter meals based on the selected category
    const filteredMeals = category
        ? meals.filter(meal =>
            meal.category.toLowerCase() === category
        )
        : meals

    return (
        <>
            <Categories />

            <section className="meals">
                <h2>
                    {category
                        ? category.charAt(0).toUpperCase() + category.slice(1)
                        : "Our Menu"}
                </h2>

                <p className="meals-description">
                    Explore our delicious food options
                </p>

                {filteredMeals.length === 0 && (
                    <p className="empty-cart">
                        No meals available in this category yet.
                    </p>
                )}

                <div className="meal-grid">
                    {filteredMeals.map(meal => (
                        <article className="meal-card" key={meal.id}>
                            <img src={meal.image} alt={meal.name} />

                            <div className="meal-info">
                                <h3>{meal.name}</h3>
                                <p>{meal.description}</p>

                                <div className="meal-bottom">
                                    <span>${meal.price.toFixed(2)}</span>

                                    <button
                                        className="add-btn"
                                        onClick={() => addToCart(meal)}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>

                <div className="back-home">
                    <Link to="/">Back to Home</Link>
                </div>
            </section>
        </>
    )
}

export default Menu