function Navbar({ cartCount }) {
    return (
        <header className="navbar">
            <a href="#" className="logo">
                Bite<span>Rush</span>
            </a>

            <nav className="nav-links" aria-label="Main navigation">
                <a href="#">Home</a>
                <a href="#menu">Menu</a>
                <a href="#orders">My Orders</a>
                <a href="#about">About</a>
            </nav>

            <div className="nav-actions">
                <button className="cart-btn">Cart ({cartCount})</button>
                <button className="login-btn">Login</button>
                <button className="signup-btn">Sign Up</button>
            </div>
        </header>
    );
}

export default Navbar;