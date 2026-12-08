import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Login({ setUser }) {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    // Log in to the user's account
    async function handleLogin(event) {
        event.preventDefault()
        setMessage('')
        setLoading(true)

        try {
            const response = await fetch(
                'http://localhost:5001/api/auth/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            )

            const data = await response.json()

            if (response.ok) {
                setUser(data.user)
                navigate('/')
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
        <section className="auth-section">
            <div className="auth-card">
                <h2>Welcome Back!</h2>
                <p>Log in to your BiteRush account.</p>

                <form onSubmit={handleLogin}>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        autoComplete="current-password"
                        required
                    />

                    {message && (
                        <p className="auth-message" role="alert">
                            {message}
                        </p>
                    )}

                    <button
                        type="submit"
                        className="auth-btn"
                        disabled={loading}
                    >
                        {loading ? 'Logging in...' : 'Login'}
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