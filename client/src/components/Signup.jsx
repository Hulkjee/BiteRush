import { useState } from 'react'
import { Link } from 'react-router-dom'

function Signup() {
    const [name, setName] = useState('')
    const [phone, setPhone] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    // Check the form before creating an account
    function handleSignup(event) {
        event.preventDefault()

        if (password !== confirmPassword) {
            alert("Passwords do not match.")
            return
        }

        alert("Registration will be available when the backend is connected.")
    }

    return (
        <section className="auth-section">
            <div className="auth-card">
                <h2>Create an Account</h2>
                <p>Join BiteRush and enjoy your favorite meals.</p>

                <form onSubmit={handleSignup}>

                    <label htmlFor="name">Full Name</label>
                    <input
                        type="text"
                        id="name"
                        placeholder="Enter your full name"
                        value={name}
                        onChange={event => setName(event.target.value)}
                        autoComplete="name"
                        required
                    />

                    <label htmlFor="phone">Phone Number</label>
                    <input
                        type="tel"
                        id="phone"
                        placeholder="Enter your phone number"
                        value={phone}
                        onChange={event => setPhone(event.target.value)}
                        autoComplete="tel"
                        required
                    />

                    <label htmlFor="email">Email Address</label>
                    <input
                        type="email"
                        id="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={event => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                    />

                    <label htmlFor="password">Password</label>
                    <input
                        type="password"
                        id="password"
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
                        type="password"
                        id="confirmPassword"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={event => setConfirmPassword(event.target.value)}
                        autoComplete="new-password"
                        required
                    />

                    <button type="submit" className="auth-btn">
                        Sign Up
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