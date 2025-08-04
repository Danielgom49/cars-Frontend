import { createContext, useContext, useState, useEffect } from "react";
import * as authService from "../services/AuthService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const token = localStorage.getItem("token");
        const userId = localStorage.getItem("userId");
        if(token){     
            const loadUser = async () => {
                try {
                    const userData = await authService.getProfile(userId);
                    setUser(userData);
                } catch (error) {
                    console.error("Error cargando usuario:", error);
                    setUser(null);
                } finally {
                    setLoading(false);
                }
            };
            loadUser();
        }else{
            setLoading(false);
        }
    }, []);

    const login = async (credentials) => {
        try {
            const { token } = await authService.login(credentials);
            localStorage.setItem("token", token.token);
            localStorage.setItem("userId", token.userId);
            const userData = await authService.getProfile(token.userId);
            setUser(userData);
            return true;
        } catch (error) {
            console.error("Error en login:", error);
            return false;
        }
    };

    const register = async (userData) => {
        try {
            const { user } = await authService.register(userData);
            return user;
        } catch (error) {
            console.error("Error en registro:", error);
            return false;
        }
    };


    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("userId");
        setUser(null);
    };

    const updateUsers = (newUserData) => {
        setUser(prev => ({ ...prev, ...newUserData, id: prev.id }));
    };

    return (
        <AuthContext.Provider value={{ user, loading, login, register, logout, updateUsers }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);