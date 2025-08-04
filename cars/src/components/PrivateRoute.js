import { useAuth } from "../context/AuthContext";
import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = () => {
    const { user, loading } = useAuth();

    if (loading) return <div>Cargando...</div>;
    return user ? <Outlet /> : <Navigate to="/" />;
};

export default PrivateRoute;