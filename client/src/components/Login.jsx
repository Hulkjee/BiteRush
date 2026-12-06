import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    function handleLogin(event) {
        event.preventDefault()
        alert("Login will be available when the backend is connected.")
    }

    return (
        <section className="auth-section">
            <div className="auth-card">
                <h2>Welcome Back!</h2>
                <p>Log in to your BiteRush account.</p>

                <form onSubmit={handleLogin}>
                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        required
                    />

                    <button type="submit" className="auth-btn">
                        Login
                    </button>
                </form>

                <p className="auth-bottom">
                    Don't have an account? <Link to="/signup">Sign Up</Link>
                </p>
            </div>
        </section>
    )
}

export default Login