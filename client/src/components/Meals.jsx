import meals from '../data/meals'

function Meals({ addToCart }) {
    return (
        <section className="meals" id="menu">
            <h2>Popular Meals</h2>

            <p className="meals-description">
                Explore some of our favorite dishes
            </p>

            <div className="meal-grid">
                {meals.slice(0, 4).map(meal => (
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
        </section>
    )
}

export default Meals