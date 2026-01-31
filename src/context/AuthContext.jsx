import { createContext, useState, useContext, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);

    useEffect(() => {
        // Check local storage for mock session
        const storedUser = localStorage.getItem('mock_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const login = (email, password) => {
        // Mock Login Logic
        if (email && password) {
            const mockUser = { name: email.split('@')[0], email };
            setUser(mockUser);
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            return true;
        }
        return false;
    };

    const signup = (name, email, password) => {
        // Mock Signup Logic
        if (name && email && password) {
            const mockUser = { name, email };
            setUser(mockUser);
            localStorage.setItem('mock_user', JSON.stringify(mockUser));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('mock_user');
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
