import { useState, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import './App.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Categories from './components/Categories'
import Meals from './components/Meals'
import Cart from './components/Cart'
import Login from './components/Login'
import Signup from './components/Signup'
import Menu from './components/Menu'
import About from './components/About'
import Footer from './components/Footer'
import Orders from './components/Orders'
import DiscoverMeals from './components/DiscoverMeals'

function App() {
    const [cart, setCart] = useState([])
    const [user, setUser] = useState(null)

    // Check if the user is already logged in
    useEffect(() => {
        async function checkUser() {
            try {
                const response = await fetch(
                    'http://localhost:5001/api/auth/me',
                    {
                        credentials: 'include'
                    }
                )

                if (response.ok) {
                    const data = await response.json()
                    setUser(data.user)
                }
            } catch (error) {
                console.error('Unable to check login session.', error)
            }
        }

        checkUser()
    }, [])

    // Log out of the current account
    async function handleLogout() {
        try {
            const response = await fetch(
                'http://localhost:5001/api/auth/logout',
                {
                    method: 'POST',
                    credentials: 'include'
                }
            )

            if (response.ok) {
                setUser(null)
                setCart([])
            } else {
                alert('Unable to log out.')
            }
        } catch {
            alert('Unable to connect to the server.')
        }
    }

    // Add a meal to the shopping cart
    function addToCart(meal) {
        setCart(currentCart => {
            const existingMeal = currentCart.find(
                item => item.id === meal.id
            )

            if (existingMeal) {
                return currentCart.map(item =>
                    item.id === meal.id
                        ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
                        : item
                )
            }

            return [...currentCart, { ...meal, quantity: 1 }]
        })
    }

    // Increase the quantity of a meal
    function increaseQuantity(id) {
        setCart(currentCart => currentCart.map(item =>
            item.id === id
                ? { ...item, quantity: Math.min(item.quantity + 1, 99) }
                : item
        ))
    }

    // Decrease the quantity of a meal
    function decreaseQuantity(id) {
        setCart(currentCart => currentCart.map(item =>
            item.id === id
                ? { ...item, quantity: item.quantity - 1 }
                : item
        ).filter(item => item.quantity > 0))
    }

    // Remove a meal from the cart
    function removeItem(id) {
        setCart(currentCart => currentCart.filter(
            item => item.id !== id
        ))
    }

    // Count all items in the cart
    const cartCount = cart.reduce(
        (total, item) => total + item.quantity, 0
    )

    return (
        <>
            <Navbar
                cartCount={cartCount}
                user={user}
                handleLogout={handleLogout}
            />

            <main>
                <Routes>

                    {/* Home page */}
                    <Route path="/" element={
                        <>
                            <Hero />
                            <Categories />
                            <Meals addToCart={addToCart} />
                            <DiscoverMeals />
                        </>
                    } />

                    {/* Full menu page */}
                    <Route path="/menu" element={
                        <Menu addToCart={addToCart} />
                    } />

                    {/* Selected category page */}
                    <Route path="/menu/:category" element={
                        <Menu addToCart={addToCart} />
                    } />

                    {/* Shopping cart page */}
                    <Route path="/cart" element={
                        <Cart
                            cart={cart}
                            increaseQuantity={increaseQuantity}
                            decreaseQuantity={decreaseQuantity}
                            removeItem={removeItem}
                            user={user}
                            setCart={setCart}
                        />
                    } />

                    {/* Login page */}
                    <Route path="/login" element={
                        <Login setUser={setUser} />
                    } />

                    {/* Signup page */}
                    <Route path="/signup" element={<Signup />} />

                    {/* My Orders page */}
                    <Route path="/orders" element={
                        <Orders user={user} />
                    } />

                    {/* About page */}
                    <Route path="/about" element={<About />} />

                </Routes>
            </main>

            <Footer />
        </>
    )
}

export default App