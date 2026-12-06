const meals = [
    {
        id: 1,
        name: "Classic Cheeseburger",
        category: "Burgers",
        description: "Juicy beef patty with cheese and fresh vegetables.",
        price: 9.99,
        image: "/images/Burger.avif"
    },
    {
        id: 2,
        name: "Pepperoni Pizza",
        category: "Pizza",
        description: "Freshly baked pizza with pepperoni and melted cheese.",
        price: 12.99,
        image: "/images/Pizza.jpg"
    },
    {
        id: 3,
        name: "Chicken Alfredo",
        category: "Pasta",
        description: "Creamy pasta served with tender chicken.",
        price: 11.99,
        image: "/images/Pasta.jpg"
    },
    {
        id: 4,
        name: "Grilled Chicken",
        category: "Chicken",
        description: "Juicy grilled chicken with a savory marinade.",
        price: 10.99,
        image: "/images/Chicken.jpg"
    }
]

function Meals({ addToCart }) {
    return (
        <section className="meals" id="menu">
            <h2>Popular Meals</h2>
            <p className="meals-description">
                Explore some of our favorite dishes
            </p>

            <div className="meal-grid">
                {meals.map((meal) => (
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