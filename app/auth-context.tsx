"use client";
import { createContext, useContext, useState, useEffect } from "react";

type AuthContextType = {
    isAuthenticated: boolean;
    login: (userData: AuthUser) => void;
    logout: () => void;
    user: AuthUser | null;
    loading: boolean;
};

type AuthUser = {
    id: string;
    name: string;
    email: string;
    token: string;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);
const tokenKey = "auth_token";
const userKey = "auth_user";

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
    const [user, setUser] = useState<AuthUser | null>(null);
    // Must start true so guards wait until localStorage has been checked
    const [loading, setLoading] = useState<boolean>(true);
    const [token, setToken] = useState<string | null>(null);

    useEffect(() => {
        const storedToken = localStorage.getItem(tokenKey);
        const storedUser = localStorage.getItem(userKey);

        if (storedToken == null) {
            setIsAuthenticated(false);
            setUser(null);
            setLoading(false);
            return;
        }

        setToken(storedToken);

        if (storedUser != null) {
            try {
                const parsedUser = JSON.parse(storedUser) as AuthUser;
                setUser(parsedUser);
                setIsAuthenticated(true);
                setLoading(false);
                // Refresh profile in the background; don't kick the user out on network blips
                revalidateToken(storedToken, false);
                return;
            } catch {
                localStorage.removeItem(userKey);
            }
        }

        // Token exists but no usable stored user — verify with API
        revalidateToken(storedToken, true);
    }, []);

    const login = (userData: AuthUser) => {
        setUser(userData);
        setToken(userData.token);
        setIsAuthenticated(true);
        setLoading(false);
        localStorage.setItem(tokenKey, userData.token);
        localStorage.setItem(userKey, JSON.stringify(userData));
    };

    const logout = () => {
        localStorage.removeItem(tokenKey);
        localStorage.removeItem(userKey);
        setToken(null);
        setIsAuthenticated(false);
        setUser(null);
        setLoading(false);
    };

    const revalidateToken = async (authToken: string, blockUi: boolean) => {
        if (blockUi) {
            setLoading(true);
        }
        try {
            const response = await fetch(
                "https://unstockinged-unarduous-reece.ngrok-free.dev/api/auth/me",
                {
                    headers: {
                        Authorization: `Bearer ${authToken}`,
                    },
                }
            );
            if (!response.ok) {
                throw new Error("Failed to revalidate token");
            }
            const userData = await response.json();
            const nextUser: AuthUser = {
                id: userData.id ?? userData.user?.id,
                name: userData.name ?? userData.user?.name,
                email: userData.email ?? userData.user?.email,
                token: authToken,
            };
            setUser(nextUser);
            setIsAuthenticated(true);
            localStorage.setItem(userKey, JSON.stringify(nextUser));
        } catch (error) {
            console.error("Error revalidating token:", error);
            // Only clear the session when we were depending on /me to establish auth
            if (blockUi) {
                localStorage.removeItem(tokenKey);
                localStorage.removeItem(userKey);
                setToken(null);
                setUser(null);
                setIsAuthenticated(false);
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, login, logout, user, loading }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
