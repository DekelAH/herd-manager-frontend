import { initializeMockData } from './mockData';
import { t } from '../utils/translations';

// Initialize data on first load
initializeMockData();

// Simulate API delay
const delay = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

// Login
export async function login(username, password) {
    await delay();
    
    const storedUser = JSON.parse(localStorage.getItem('sheeply_user') || '{}');
    
    if (username === storedUser.username && password === storedUser.password) {
        const currentUser = {
            username: storedUser.username,
            email: storedUser.email,
            farmName: storedUser.farmName
        };
        localStorage.setItem('sheeply_currentUser', JSON.stringify(currentUser));
        return currentUser;
    } else {
        const language = localStorage.getItem('sheeply_language') || 'he';
        throw new Error(t('auth.invalidCredentials', language));
    }
}

// Signup
export async function signup(userData) {
    await delay();
    
    const language = localStorage.getItem('sheeply_language') || 'he';
    
    // Check if user already exists
    const existingUser = localStorage.getItem('sheeply_user');
    if (existingUser) {
        const existing = JSON.parse(existingUser);
        if (existing.username === userData.username) {
            throw new Error(t('auth.usernameExists', language));
        }
        if (existing.email === userData.email) {
            throw new Error(t('auth.emailExists', language));
        }
    }
    
    // Save new user
    const newUser = {
        username: userData.username,
        password: userData.password,
        email: userData.email,
        farmName: userData.farmName || 'My Farm'
    };
    
    localStorage.setItem('sheeply_user', JSON.stringify(newUser));
    
    // Auto login after signup
    const currentUser = {
        username: newUser.username,
        email: newUser.email,
        farmName: newUser.farmName
    };
    localStorage.setItem('sheeply_currentUser', JSON.stringify(currentUser));
    
    return currentUser;
}

// Logout
export async function logout() {
    await delay(200);
    localStorage.removeItem('sheeply_currentUser');
    return { success: true };
}

// Get current user
export function getCurrentUser() {
    const currentUser = localStorage.getItem('sheeply_currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

// Check if authenticated
export function isAuthenticated() {
    return !!getCurrentUser();
}

// Update user profile
export async function updateProfile(userData) {
    await delay();
    
    const currentUser = getCurrentUser();
    if (!currentUser) {
        throw new Error('Not authenticated');
    }
    
    const storedUser = JSON.parse(localStorage.getItem('sheeply_user') || '{}');
    
    const updatedUser = {
        ...storedUser,
        email: userData.email || storedUser.email,
        farmName: userData.farmName || storedUser.farmName
    };
    
    // Don't allow username change in this mock
    localStorage.setItem('sheeply_user', JSON.stringify(updatedUser));
    
    const updatedCurrentUser = {
        username: updatedUser.username,
        email: updatedUser.email,
        farmName: updatedUser.farmName
    };
    
    localStorage.setItem('sheeply_currentUser', JSON.stringify(updatedCurrentUser));
    
    return updatedCurrentUser;
}
