import { NavLink, useNavigate } from "react-router-dom";
import { getCurrentUser, logout } from "../services/auth.service";
import { showSuccessMsg } from "../services/event-bus.service";

export function AppHeader() {
    const navigate = useNavigate();
    const user = getCurrentUser();

    async function handleLogout() {
        await logout();
        showSuccessMsg('Logged out successfully');
        navigate('/login');
    }

    return (
        <header className="app-header">
            <div className="logo">
                <img src="/logo-desktop.svg" alt="Sheeply Logo" className="logo-desktop" />
                <img src="/logo-mobile.svg" alt="Sheeply Logo" className="logo-mobile" />
            </div>
            
            <nav className="main-nav">
                <NavLink 
                    to="/statistics" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    Statistics
                </NavLink>
                <NavLink 
                    to="/sheep" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    Sheep
                </NavLink>
                <NavLink 
                    to="/matching" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    Matching
                </NavLink>
                <NavLink 
                    to="/about" 
                    className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}
                >
                    About
                </NavLink>
            </nav>
            
            <div className="user-actions">
                {user && (
                    <>
                        <p className="greeting">Hello, {user.username}</p>
                        <button className="btn-logout" onClick={handleLogout}>Logout</button>
                    </>
                )}
            </div>
        </header>
    );
}