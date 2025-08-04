import { useState } from 'react';
import FormUser from '../modals/FormUser';
import { useAuth } from "../context/AuthContext";
import { editUser } from '../services/AuthService';
import Alerts from '../modals/Alerts';

const Nav = () => {
    const [showRegisterModal, setShowRegisterModal] = useState(false);
    const { user, logout, updateUsers } = useAuth();
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    // Función para abrir modal en modo edición
    const handleEdit = () => {
        setShowRegisterModal(true);
    };

    const handleSubmit = async (userData) => {
        try{
            if (user?.id) {
                const updatedUserData = await editUser(userData, user);
                updateUsers(updatedUserData);
                setShowRegisterModal(false);
            }
        }
        catch (error) {
            setAlertMessage(error.response?.data?.message || 'Error al editar el usuario');
            console.error("Error al editar el usuario:", error);
        }
    };
    return (
       <header className={`bg-blue-800 text-white`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <h1 className="text-xl font-bold">Autos</h1>
                    <div className="flex items-center space-x-4">
                        {user && (
                            <>
                            { <span>{user.username}</span> }
                            <button onClick={() => handleEdit()} className="text-blue-200 hover:text-white flex flex-row" title="Editar perfil">
                                <p className="px-2">Editar usuario</p>
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                    <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
                                </svg>
                            </button>
                            </>
                        )}
                        <button onClick={logout} className="bg-red-500 hover:bg-red-600 px-3 py-1 rounded text-sm">
                            Cerrar sesión
                        </button>
                    </div>
                </div>
            </div>
            {/* Modal editar usuarios */}
            {showRegisterModal && (
                <FormUser 
                    onSubmit={handleSubmit}
                    isLoggedIn={true}
                    isEditMode={true}
                    initialData={user}
                    onClose={() => setShowRegisterModal(false)}
                />
            )}
            {showAlert && (
                <Alerts 
                    message={alertMessage}
                    onClose={() => setShowAlert(false)}
                    type="error"
                />
            )}
        </header>
    )
}

export default Nav