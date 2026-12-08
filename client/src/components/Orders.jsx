import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'

function Orders({ user }) {
    const [orders, setOrders] = useState([])
    const [loading, setLoading] = useState(true)
    const [message, setMessage] = useState('')
    const [editingId, setEditingId] = useState(null)
    const [editedItems, setEditedItems] = useState([])
    const [saving, setSaving] = useState(false)

    const apiUrl = 'http://localhost:5001/api/orders'

    // Get all orders from the database
    async function fetchOrders() {
        try {
            const response = await fetch(apiUrl, {
                credentials: 'include'
            })

            const data = await response.json()

            if (response.ok) {
                setOrders(data.orders)
            } else {
                setMessage(data.message)
            }
        } catch {
            setMessage('Unable to retrieve orders.')
        } finally {
            setLoading(false)
        }
    }

    // Load orders when the customer opens the page
    useEffect(() => {
        setOrders([])
        setEditingId(null)
        setMessage('')

        if (user) {
            setLoading(true)
            fetchOrders()
        } else {
            setLoading(false)
        }
    }, [user])

    // Start editing an order
    function editOrder(order) {
        setEditingId(order.id)
        setEditedItems(order.items.map(item => ({ ...item })))
        setMessage('')
    }

    // Change the quantity of a meal
    function changeQuantity(mealId, amount) {
        setEditedItems(currentItems =>
            currentItems.map(item =>
                item.meal_id === mealId
                    ? {
                        ...item,
                        quantity: Math.max(
                            1, Math.min(99, item.quantity + amount)
                        )
                    }
                    : item
            )
        )
    }

    // Save the updated order
    async function saveOrder(orderId) {
        setSaving(true)
        setMessage('')

        try {
            const response = await fetch(`${apiUrl}/${orderId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'include',
                body: JSON.stringify({
                    items: editedItems.map(item => ({
                        mealId: item.meal_id,
                        quantity: item.quantity
                    }))
                })
            })

            const data = await response.json()

            if (response.ok) {
                setEditingId(null)
                await fetchOrders()
            } else {
                setMessage(data.message)
            }
        } catch {
            setMessage('Unable to update order.')
        } finally {
            setSaving(false)
        }
    }

    // Cancel an existing order
    async function cancelOrder(orderId) {
        const confirmed = window.confirm(
            'Are you sure you want to cancel this order?'
        )

        if (!confirmed) {
            return
        }

        setSaving(true)
        setMessage('')

        try {
            const response = await fetch(`${apiUrl}/${orderId}`, {
                method: 'DELETE',
                credentials: 'include'
            })

            const data = await response.json()

            if (response.ok) {
                setOrders(currentOrders =>
                    currentOrders.filter(order => order.id !== orderId)
                )

                if (editingId === orderId) {
                    setEditingId(null)
                }
            } else {
                setMessage(data.message)
            }
        } catch {
            setMessage('Unable to cancel order.')
        } finally {
            setSaving(false)
        }
    }

    return (
        <section className="orders-section">
            <h1>My Orders</h1>

            {!user ? (
                <div className="empty-orders">
                    <p>Please log in to view your orders.</p>
                    <Link to="/login">Login</Link>
                </div>
            ) : (
                <>
                    {message && (
                        <p className="order-message" role="alert">
                            {message}
                        </p>
                    )}

                    {loading ? (
                        <p className="empty-orders">Loading orders...</p>
                    ) : orders.length === 0 ? (
                        <div className="empty-orders">
                            <p>You haven't placed any orders yet.</p>
                            <Link to="/menu">Explore Menu</Link>
                        </div>
                    ) : (
                        <div className="orders-list">
                            {orders.map(order => {
                                const isEditing = editingId === order.id

                                const items = isEditing
                                    ? editedItems
                                    : order.items

                                const total = isEditing
                                    ? items.reduce(
                                        (sum, item) =>
                                            sum + Number(item.price) * item.quantity,
                                        0
                                    )
                                    : Number(order.total_price)

                                return (
                                    <article
                                        className="order-card"
                                        key={order.id}
                                    >
                                        <div className="order-header">
                                            <div>
                                                <h2>Order #{order.id}</h2>
                                                <p>
                                                    {new Date(
                                                        order.created_at
                                                    ).toLocaleString()}
                                                </p>
                                            </div>

                                            <span className="order-status">
                                                {order.status}
                                            </span>
                                        </div>

                                        <div className="order-items">
                                            {items.map(item => (
                                                <div
                                                    className="order-item"
                                                    key={item.meal_id}
                                                >
                                                    <div>
                                                        <h3>{item.meal_name}</h3>
                                                        <p>
                                                            ${Number(item.price).toFixed(2)}
                                                            {' '}each
                                                        </p>
                                                    </div>

                                                    {isEditing ? (
                                                        <div className="quantity-controls">
                                                            <button
                                                                onClick={() =>
                                                                    changeQuantity(item.meal_id, -1)
                                                                }
                                                                disabled={saving || item.quantity <= 1}
                                                                aria-label={`Decrease ${item.meal_name} quantity`}
                                                            >
                                                                -
                                                            </button>

                                                            <span>{item.quantity}</span>

                                                            <button
                                                                onClick={() =>
                                                                    changeQuantity(item.meal_id, 1)
                                                                }
                                                                disabled={saving || item.quantity >= 99}
                                                                aria-label={`Increase ${item.meal_name} quantity`}
                                                            >
                                                                +
                                                            </button>
                                                        </div>
                                                    ) : (
                                                        <p>Qty: {item.quantity}</p>
                                                    )}

                                                    <strong>
                                                        ${(Number(item.price) * item.quantity).toFixed(2)}
                                                    </strong>
                                                </div>
                                            ))}
                                        </div>

                                        <div className="order-footer">
                                            <h3>Total: ${total.toFixed(2)}</h3>

                                            {order.status === 'Pending' && (
                                                <div className="order-actions">
                                                    {isEditing ? (
                                                        <>
                                                            <button
                                                                className="edit-order-btn"
                                                                onClick={() => saveOrder(order.id)}
                                                                disabled={saving}
                                                            >
                                                                Save Changes
                                                            </button>

                                                            <button
                                                                className="cancel-order-btn"
                                                                onClick={() => setEditingId(null)}
                                                                disabled={saving}
                                                            >
                                                                Discard Changes
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <>
                                                            <button
                                                                className="edit-order-btn"
                                                                onClick={() => editOrder(order)}
                                                                disabled={saving}
                                                            >
                                                                Edit Order
                                                            </button>

                                                            <button
                                                                className="cancel-order-btn"
                                                                onClick={() => cancelOrder(order.id)}
                                                                disabled={saving}
                                                            >
                                                                Cancel Order
                                                            </button>
                                                        </>
                                                    )}
                                                </div>
                                            )}
                                        </div>
                                    </article>
                                )
                            })}
                        </div>
                    )}
                </>
            )}
        </section>
    )
}

export default Orders