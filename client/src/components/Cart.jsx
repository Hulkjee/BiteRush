function Cart({ cart, increaseQuantity, decreaseQuantity, removeItem }) {

    // Calculate the total price
    const totalPrice = cart.reduce(
        (total, item) => total + item.price * item.quantity, 0
    )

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
                                    >
                                        -
                                    </button>

                                    <span>{item.quantity}</span>

                                    <button
                                        onClick={() => increaseQuantity(item.id)}
                                        aria-label={`Increase ${item.name} quantity`}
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
                                >
                                    Remove
                                </button>

                            </article>
                        ))}
                    </div>

                    <div className="cart-summary">
                        <h3>Total: ${totalPrice.toFixed(2)}</h3>
                        <button className="checkout-btn" disabled>
                            Place Order
                        </button>
                    </div>
                </>
            )}
        </section>
    )
}

export default Cart