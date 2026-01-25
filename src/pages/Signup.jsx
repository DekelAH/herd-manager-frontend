import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { signup } from '../services/auth.service';
import { showSuccessMsg, showErrorMsg } from '../services/event-bus.service';
import '../assets/style/Login.css';

export function Signup() {
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
        confirmPassword: '',
        farmName: ''
    });
    const [isLoading, setIsLoading] = useState(false);
    const navigate = useNavigate();

    function handleChange(e) {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();
        
        // Validation
        if (!formData.username || !formData.email || !formData.password || !formData.confirmPassword) {
            showErrorMsg('Please fill in all required fields');
            return;
        }

        if (formData.password !== formData.confirmPassword) {
            showErrorMsg('Passwords do not match');
            return;
        }

        if (formData.password.length < 6) {
            showErrorMsg('Password must be at least 6 characters');
            return;
        }

        setIsLoading(true);
        try {
            const user = await signup(formData);
            showSuccessMsg(`Welcome to Sheeply, ${user.username}!`);
            navigate('/statistics');
        } catch (error) {
            showErrorMsg(error.message);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <div className="auth-container">
            <div className="auth-card">
                <div className="auth-header">
                    <img src="/logo-mobile.svg" alt="Sheeply" className="auth-logo" />
                    <h1>Join Sheeply</h1>
                    <p>Start managing your herd today</p>
                </div>

                <form onSubmit={handleSubmit} className="auth-form">
                    <div className="form-group">
                        <label htmlFor="username">Username *</label>
                        <input
                            type="text"
                            id="username"
                            name="username"
                            value={formData.username}
                            onChange={handleChange}
                            placeholder="Choose a username"
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="email">Email *</label>
                        <input
                            type="email"
                            id="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="your@email.com"
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="farmName">Farm Name</label>
                        <input
                            type="text"
                            id="farmName"
                            name="farmName"
                            value={formData.farmName}
                            onChange={handleChange}
                            placeholder="Optional: Your farm name"
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password *</label>
                        <input
                            type="password"
                            id="password"
                            name="password"
                            value={formData.password}
                            onChange={handleChange}
                            placeholder="At least 6 characters"
                            disabled={isLoading}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="confirmPassword">Confirm Password *</label>
                        <input
                            type="password"
                            id="confirmPassword"
                            name="confirmPassword"
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            placeholder="Re-enter your password"
                            disabled={isLoading}
                        />
                    </div>

                    <button 
                        type="submit" 
                        className="btn-primary btn-block"
                        disabled={isLoading}
                    >
                        {isLoading ? 'Creating account...' : 'Create Account'}
                    </button>
                </form>

                <div className="auth-footer">
                    <p>Already have an account? <Link to="/login">Login</Link></p>
                </div>
            </div>
        </div>
    );
}
