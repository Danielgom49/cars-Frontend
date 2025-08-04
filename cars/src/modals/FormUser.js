import { useEffect, useState } from "react";

const FormUser = ({ onClose, onSubmit, initialData = {}, isEditMode = false, isLoggedIn = false }) => {
    const [formData, setFormData] = useState({
        username: initialData?.username || "",
        email: initialData?.email || "",
        password: ""
    });
    
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        onSubmit(formData); // Envía los datos al componente padre
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="w-full max-w-md bg-white rounded-lg shadow-xl overflow-hidden border-2 border-blue-700">
                <div className="bg-blue-700 p-4 flex justify-between items-center">
                    <h2 className="text-2xl font-bold text-white">
                        {isEditMode ? "Editar Perfil" : isLoggedIn ? "Agregar Usuario" : "Registro de Usuario"}
                    </h2>
                    <button onClick={onClose} className="text-white hover:text-gray-200 text-2xl" > &times; </button>
                </div>

                <form onSubmit={handleSubmit} className="p-6 space-y-6">
                {/* Username */}
                    <div>
                        <label htmlFor="username" className="block text-gray-700 mb-2"> Nombre de Usuario <span className="text-red-500">*</span> </label>
                        <input type="text" id="username" name="username" value={formData.username} onChange={handleChange} maxLength="50" required
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-700"
                            placeholder="usuario" style={{ color: 'black' }}/>
                    </div>

                    {/* Email */}
                    <div>
                        <label htmlFor="email" className="block text-gray-700 mb-2"> Correo Electrónico <span className="text-red-500">*</span> </label>
                        <input type="email" id="email" name="email" value={formData.email} onChange={handleChange} maxLength="100" required
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-700"
                            placeholder="usuario@ejemplo.com" style={{ color: 'black' }}/>
                    </div>

                    {/* Password */}
                    <div>
                        <label htmlFor="password" className="block text-gray-700 mb-2"> 
                            Contraseña {!isEditMode && <span className="text-red-500">*</span>}
                        </label>
                        <input type="password" id="password" name="password" value={formData.password} onChange={handleChange} required={!isEditMode}
                            className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-700"
                            placeholder="contraseña" style={{ color: 'black' }} />
                    </div>

                    {/* Botones */}
                    <div className="flex flex-col space-y-4 pt-4">
                        <button type="submit" className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 px-4 rounded-md transition duration-200" >
                            {isEditMode ? "Guardar Cambios" : "Registrarse"}
                        </button>

                        {!isLoggedIn && (
                        <p className="text-center text-sm text-gray-600">
                            ¿Ya tienes cuenta?{' '}
                            <a href="#" className="text-blue-700 hover:underline" onClick={onClose}> Inicia Sesión </a>
                        </p>
                        )}
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormUser;