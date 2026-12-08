import { Link } from 'react-router-dom'

function Navbar({ cartCount, user, handleLogout }) {
    return (
        <header className="navbar">
            <Link to="/" className="logo">
                Bite<span>Rush</span>
            </Link>

            <nav className="nav-links" aria-label="Main navigation">
                <Link to="/">Home</Link>
                <Link to="/menu">Menu</Link>
                <Link to="/orders">My Orders</Link>
                <Link to="/about">About</Link>
            </nav>

            <div className="nav-actions">
                <Link to="/cart" className="cart-btn">
                    Cart ({cartCount})
                </Link>

                {user ? (
                    <>
                        <span className="customer-name">
                            Hi, {user.full_name.split(' ')[0]}
                        </span>

                        <button
                            className="logout-btn"
                            onClick={handleLogout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link to="/login" className="login-btn">
                            Login
                        </Link>

                        <Link to="/signup" className="signup-btn">
                            Sign Up
                        </Link>
                    </>
                )}
            </div>
        </header>
    )
}

export default Navbar