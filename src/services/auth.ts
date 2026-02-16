export interface User {
    email: string;
    password: string; // In a real app, this would be hashed!
    name: string;
}

const USERS_KEY = 'tax_savings_pro_users';

export const AuthService = {
    getUsers: (): User[] => {
        const users = localStorage.getItem(USERS_KEY);
        return users ? JSON.parse(users) : [];
    },

    saveUser: (user: User): boolean => {
        const users = AuthService.getUsers();
        if (users.find(u => u.email === user.email)) {
            return false; // User already exists
        }
        users.push(user);
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        return true;
    },

    login: (email: string, password: string): User | null => {
        const users = AuthService.getUsers();
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
        return user || null;
    },

    checkEmail: (email: string): boolean => {
        const users = AuthService.getUsers();
        return users.some(u => u.email.toLowerCase() === email.toLowerCase());
    },

    updatePassword: (email: string, newPassword: string): boolean => {
        const users = AuthService.getUsers();
        const userIndex = users.findIndex(u => u.email.toLowerCase() === email.toLowerCase());
        if (userIndex === -1) return false;

        users[userIndex].password = newPassword;
        localStorage.setItem(USERS_KEY, JSON.stringify(users));
        return true;
    }
};
