import { createContext, useContext, useState, useEffect } from 'react';
import type { ReactNode } from 'react';

interface UserContextType {
    name: string;
    email: string;
    setUser: (user: { name: string; email: string }) => void;
    logout: () => void;
    isAuthenticated: boolean;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: ReactNode }) {
    const [user, setUserState] = useState<{ name: string; email: string }>(() => {
        const stored = localStorage.getItem('currentUser');
        return stored ? JSON.parse(stored) : { name: '', email: '' };
    });

    useEffect(() => {
        localStorage.setItem('currentUser', JSON.stringify(user));
    }, [user]);

    const setUser = (newUser: { name: string; email: string }) => {
        setUserState(newUser);
    };

    const logout = () => {
        setUserState({ name: '', email: '' });
        localStorage.removeItem('currentUser');
    };

    const isAuthenticated = !!user.email;

    return (
        <UserContext.Provider value={{ name: user.name, email: user.email, setUser, logout, isAuthenticated }}>
            {children}
        </UserContext.Provider>
    );
}

export function useUser() {
    const context = useContext(UserContext);
    if (context === undefined) {
        throw new Error('useUser must be used within a UserProvider');
    }
    return context;
}
