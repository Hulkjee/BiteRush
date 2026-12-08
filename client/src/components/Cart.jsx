import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Cart({
    cart,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    user,
    setCart
}) {
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)
    const navigate = useNavigate()

    // Calculate the total price
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    )

    // Send the order to the backend
    async function placeOrder() {
        if (!user) {
            alert('Please log in to place your order.')
            navigate('/login')
            return
        }

        setLoading(true)
        setMessage('')

        try {
            const response = await fetch(
                'http://localhost:5001/api/orders',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        items: cart.map(item => ({
                            mealId: item.id,
                            quantity: item.quantity
                        }))
                    })
                }
            )

            const data = await response.json()

            if (response.ok) {
                setCart([])
                alert('Order placed successfully!')
                navigate('/orders')
            } else {
                setMessage(data.message)
            }

        } catch {
            setMessage('Unable to connect to the server.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="cart-section" id="cart">
            <h2>Your Shopping Cart</h2>

            {cart.length === 0 ? (
                <p className="empty-cart">Your cart is empty.</p>
            ) : (
                <>
                    <div className="cart-items">
                        {cart.map(item => (
                            <article className="cart-item" key={item.id}>
                                <img src={item.image} alt={item.name} />

                                <div className="cart-info">
                                    <h3>{item.name}</h3>
                                    <p>${item.price.toFixed(2)}</p>
                                </div>

                                <div className="quantity-controls">
                                    <button
                                        onClick={() => decreaseQuantity(item.id)}
                                        aria-label={`Decrease ${item.name} quantity`}
                                        disabled={loading}
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                        aria-label={`Increase ${item.name} quantity`}
                                        disabled={loading || item.quantity >= 99}
                                    >
                                        +
                                    </button>
                                </div>

                                <p className="item-total">
                                    ${(item.price * item.quantity).toFixed(2)}
                                </p>

                                <button
                                    className="remove-btn"
                                    onClick={() => removeItem(item.id)}
                                    disabled={loading}
                                >
                                    Remove
                                </button>
                            </article>
                        ))}
                    </div>

                    {message && (
                        <p className="order-message" role="alert">
                            {message}
                        </p>
                    )}

                    <div className="cart-summary">
                        <h3>Total: ${totalPrice.toFixed(2)}</h3>

                        <button
                            className="checkout-btn"
                            onClick={placeOrder}
                            disabled={loading}
                        >
                            {loading ? 'Placing Order...' : 'Place Order'}
                        </button>
                    </div>
                </>
            )}
        </section>
    )
}

export default Cart