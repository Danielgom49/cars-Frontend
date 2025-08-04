import { useState } from "react";
import FormUser from "../modals/FormUser"
import { useAuth } from "../context/AuthContext"
import Alerts from "../modals/Alerts";

const Login = () => {
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');
    const [loginData, setLoginData] = useState({
        username: "",
        password: "",
    });
    const { login, register } = useAuth()

    const handleRegister = async (userData) => {
        try {
            await register(userData); 
            setShowRegisterModal(false);
        } catch (error) {
            setAlertMessage(error.response?.data?.message || 'Error al guardar el usuario');
        }
    };

    // Función para manejar cambios en los inputs del login
    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setLoginData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    // Función para manejar el envío del formulario de login
    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        try {
            const success = await login(loginData);
            if (success) {
                window.location.href = "/cars";
            } else {
                setAlertMessage('Credenciales incorrectas. Por favor intente nuevamente.');
                setShowAlert(true);
            }
        } catch (error) {
            setAlertMessage(error.message || 'Error al iniciar sesión');
            setShowAlert(true);
        }
    };
    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
            <form onSubmit={handleLoginSubmit}className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden border-2 border-blue-700">
                
                <div className="bg-blue-700 p-6 text-center">
                    <h2 className="text-2xl font-bold text-white">Iniciar Sesión</h2>
                </div>
                
                <div className="p-6 space-y-6 min-h-[400px] flex flex-col justify-between">
                    <div className="space-y-6">
                            {/* Usuario */}
                            <div>
                                <label htmlFor="username" className="block text-gray-700 mb-2"> Usuario </label>
                                <input type="text" id="username" name="username" value={loginData.username} onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-700" 
                                    placeholder="Tu usuario"/>
                            </div>
                            {/* Contraseña */}
                            <div>
                                <label htmlFor="password" className="block text-gray-700 mb-2"> Contraseña </label>
                                <input type="password" id="password" name="password" value={loginData.password} onChange={handleInputChange}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-700"
                                    placeholder="Tu contraseña"/>
                            </div>
                    </div>
                    
                    <div>
                        <button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-md transition duration-200">
                            Ingresar
                        </button>
                    </div>

                    <div className="bg-gray-50 px-6 py-4 text-center border-t border-blue-700">
                        <button type="button" className="text-blue-500 hover:underline text-sm" onClick={() => setShowRegisterModal(true)}>
                            Registrarse
                        </button>
                    </div>
                </div>
            </form>
            {/* Modar Registro */}
            {showRegisterModal && (
                <FormUser
                    onClose={() => setShowRegisterModal(false)}
                    onSubmit={handleRegister}
                    isLoggedIn={false}
                />
            )}
            {showAlert && (
                <Alerts 
                    message={alertMessage}
                    onClose={() => setShowAlert(false)}
                    type="error"
                />
            )}
        </div>
    )
}

export default Login