import api, { getErrorMessage } from './http.service';

export async function login(username, password) {
    try {
        const { data } = await api.post('/auth/login', { username, password });
        const { accessToken, refreshToken, user } = data.data;

        localStorage.setItem('sheeply_accessToken', accessToken);
        localStorage.setItem('sheeply_refreshToken', refreshToken);
        localStorage.setItem('sheeply_currentUser', JSON.stringify(user));

        return user;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function signup(userData) {
    try {
        const { data } = await api.post('/auth/signup', {
            username: userData.username,
            email: userData.email,
            password: userData.password,
            farmName: userData.farmName || undefined,
        });
        const { accessToken, refreshToken, user } = data.data;

        localStorage.setItem('sheeply_accessToken', accessToken);
        localStorage.setItem('sheeply_refreshToken', refreshToken);
        localStorage.setItem('sheeply_currentUser', JSON.stringify(user));

        return user;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}

export async function logout() {
    try {
        const refreshToken = localStorage.getItem('sheeply_refreshToken');
        if (refreshToken) {
            await api.post('/auth/logout', { refreshToken });
        }
    } catch {
        // Ignore errors on logout
    } finally {
        localStorage.removeItem('sheeply_accessToken');
        localStorage.removeItem('sheeply_refreshToken');
        localStorage.removeItem('sheeply_currentUser');
    }
}

export function getCurrentUser() {
    const currentUser = localStorage.getItem('sheeply_currentUser');
    return currentUser ? JSON.parse(currentUser) : null;
}

export function isAuthenticated() {
    return !!localStorage.getItem('sheeply_accessToken');
}

export async function updateProfile(userData) {
    try {
        const { data } = await api.put('/users/me', userData);
        const user = data.data.user || data.data;
        localStorage.setItem('sheeply_currentUser', JSON.stringify(user));
        return user;
    } catch (error) {
        throw new Error(getErrorMessage(error));
    }
}
