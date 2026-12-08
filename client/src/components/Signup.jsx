import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

function Signup() {
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [message, setMessage] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    // Register a new user
    async function handleSignup(event) {
        event.preventDefault()
        setMessage('')

        if (password !== confirmPassword) {
            setMessage('Passwords do not match.')
            return
        }

        setLoading(true)

        try {
            const response = await fetch(
                'http://localhost:5001/api/auth/register',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    credentials: 'include',
                    body: JSON.stringify({
                        fullName: name,
                        phone,
                        email,
                        password
                    })
                }
            )

            const data = await response.json()

            if (response.ok) {
                alert('Account created successfully!')
                navigate('/login')
            } else {
                setMessage(data.message)
            }

        } catch (error) {
            setMessage('Unable to connect to the server.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <section className="auth-section">
            <div className="auth-card">
                <h2>Create Account</h2>
                <p>Join BiteRush and order your favorite meals.</p>

                <form onSubmit={handleSignup}>
                    <label htmlFor="name">Full Name</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        autoComplete="name"
                        maxLength={100}
                        required
                    />

                    <label htmlFor="phone">Phone Number</label>
                    <input
                        id="phone"
                        type="tel"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={event => setPhone(event.target.value)}
                        autoComplete="tel"
                        maxLength={20}
                        required
                    />

                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        autoComplete="email"
                        maxLength={255}
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        id="password"
                        type="password"
                        placeholder="Create a password"
                        value={password}
                        onChange={event => setPassword(event.target.value)}
                        autoComplete="new-password"
                        minLength={8}
                        required
                    />

                    <label htmlFor="confirmPassword">
                        Confirm Password
                    </label>
                    <input
                        id="confirmPassword"
                        type="password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={event =>
                            setConfirmPassword(event.target.value)
                        }
                        autoComplete="new-password"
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
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                <p className="auth-bottom">
                    Already have an account? <Link to="/login">Login</Link>
                </p>
            </div>
        </section>
    )
}

export default Signup