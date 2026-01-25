import { Navigate } from 'react-router-dom';
import { isAuthenticated } from '../services/auth.service';

export function ProtectedRoute({ children }) {
    if (!isAuthenticated()) {
        return <Navigate to="/login" replace />;
    }
    
    return children;
}
