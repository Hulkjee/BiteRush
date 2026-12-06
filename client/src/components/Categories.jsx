import { Link } from 'react-router-dom'

const categories = [
    { id: 1, name: "Burgers", icon: "🍔" },
    { id: 2, name: "Pizza", icon: "🍕" },
    { id: 3, name: "Pasta", icon: "🍝" },
    { id: 4, name: "Chicken", icon: "🍗" },
    { id: 5, name: "Drinks", icon: "🥤" }
]

function Categories() {
    return (
        <section className="categories">
            <h2>Browse by Category</h2>
            <p>Find something you're craving today</p>

            <div className="category-grid">
                {categories.map(category => (
                    <Link
                        to={`/menu/${category.name.toLowerCase()}`}
                        className="category-card"
                        key={category.id}
                    >
                        <span>{category.icon}</span>
                        <h3>{category.name}</h3>
                    </Link>
                ))}
            </div>
        </section>
    )
}

export default Categories