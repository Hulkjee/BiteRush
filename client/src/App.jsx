import { useState } from 'react'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Meals from './components/Meals'

function App() {
    const [cart, setCart] = useState([])

    // Add a meal to the shopping cart
    function addToCart(meal) {
        const existingMeal = cart.find(item => item.id === meal.id)

        if (existingMeal) {
            setCart(cart.map(item =>
                item.id === meal.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ))
        } else {
            setCart([...cart, { ...meal, quantity: 1 }])
        }
    }

    // Count all items in the cart
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    )

    return (
        <>
            <Navbar cartCount={cartCount} />

            <main>
                <Hero />
                <Categories />
                <Meals addToCart={addToCart} />
            </main>
        </>
    )
}

export default App