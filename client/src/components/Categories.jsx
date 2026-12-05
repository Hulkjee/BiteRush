const categories = [
    { id: 1, name: "Burgers", icon: "🍔" },
    { id: 2, name: "Pizza", icon: "🍕" },
    { id: 3, name: "Pasta", icon: "🍝" },
    { id: 4, name: "Chicken", icon: "🍗" },
    { id: 5, name: "Salads", icon: "🥗" },
    { id: 6, name: "Desserts", icon: "🍰" },
    { id: 7, name: "Drinks", icon: "🥤" }
]

function Categories() {
    return (
        <section className="categories">
            <h2>Browse by Category</h2>
            <p>Find something you're craving today</p>

            <div className="category-grid">
                {categories.map((category) => (
                    <div className="category-card" key={category.id}>
                        <span>{category.icon}</span>
                        <h3>{category.name}</h3>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Categories