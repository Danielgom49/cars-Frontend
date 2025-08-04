import { useEffect, useState } from 'react';
import FormCar from '../modals/FormCar';
import Nav from '../components/Nav';
import { createCars, deleteCars, editCars, getCars } from '../services/CarsService';
import { useAuth } from "../context/AuthContext";
import Alerts from '../modals/Alerts';

const Cars = ({ onLogout }) => {
    const [showModal, setShowModal] = useState(false);
    const [currentVehicle, setCurrentVehicle] = useState(null)
    const [vehicles, setVehicles] = useState([]);
    const [error, setError] = useState(null);
    const { user } = useAuth();
    const [filteredVehicles, setFilteredVehicles] = useState([]);
    const [searchBy, setSearchBy] = useState("");
    const [searchTerm, setSearchTerm] = useState("");
    const [showAlert, setShowAlert] = useState(false);
    const [alertMessage, setAlertMessage] = useState('');

    const fieldTranslations = { brand: "marca", model: "modelo", plate: "placa", year: "año", color: "color" };

    // Obtener vehículos al cargar el componente
    const fetchVehicles = async () => {
        try {
            const data = await getCars();
            const activeVehicles = data.filter(vehicle => vehicle.state === 0 && vehicle.user.id === user.id);
            setVehicles(activeVehicles);
            setFilteredVehicles(activeVehicles);
        } catch (err) {
            setAlertMessage(error.response?.data?.message || 'Error al cargar los autos');
            setError("Error al cargar los autos");
            console.error(err);
        }
    };
    useEffect(() => {
        fetchVehicles();
    }, []);

     // Filtro dinámico
    useEffect(() => {
        if (!searchTerm || !searchBy) {
            setFilteredVehicles(vehicles);
            return;
        }

        const filtered = vehicles.filter(vehicle => {
            const fieldValue = vehicle[searchBy]?.toString().toLowerCase();
            return fieldValue?.includes(searchTerm.toLowerCase());
        });

        setFilteredVehicles(filtered);
    }, [searchTerm, searchBy, vehicles]);

    // Función para abrir modal en modo edición
    const handleEdit = (vehicle) => {
        setCurrentVehicle(vehicle);
        setShowModal(true);
        
    };

    // Función para eliminar carro
    const handleDelete = (id) => {
        const deleteVehicles = async () => {
            try {
                await deleteCars(id);
                fetchVehicles();
            } catch (err) {
                setAlertMessage(error.response?.data?.message || 'Error al eliminar el vehículo');
                console.error(err);
            }
        };
        deleteVehicles();
    };


    const handleSubmit = (formData) => {
        try{
            if (formData.id) {
                const editVehicles = async () => {
                    try {
                        await editCars(formData, user);
                        fetchVehicles();
                    } catch (err) {
                        setAlertMessage(error.response?.data?.message || 'Error al editar el vehículo');
                        console.error(err);
                    }
                };
                editVehicles();
                setShowModal(false);
            }else{
                const addVehicles = async () => {
                    try {
                        await createCars(formData, user);
                        fetchVehicles();
                    } catch (err) {
                        setAlertMessage(error.response?.data?.message || 'Error al guardar el vehículo');
                        console.error(err);
                    }
                };
                addVehicles();
                setShowModal(false);
            }
        }
        catch (error) {
            console.error(error);
        }
    };

    // Ejemplo de usuario (deberías obtenerlo de tu sistema de autenticación)
    const currentUser = "Admin User";

    return (
        <div className="min-h-screen bg-gray-100">
            {/* Modal */}
            {showModal && (
                <FormCar
                    onClose={() => setShowModal(false)}
                    onSubmit={handleSubmit}
                    initialData={currentVehicle}
                />
            )}
            {showAlert && (
                <Alerts 
                    message={alertMessage}
                    onClose={() => setShowAlert(false)}
                    type="error"
                />
            )}
            <Nav className="border-b-2 border-blue-200 shadow-md"
                username={currentUser} 
                onLogout={onLogout} 
            />
            <div className="py-3"></div>
            <div className="max-w-7xl mx-auto bg-white rounded-xl shadow-md overflow-hidden border-2 border-blue-200">
                <div className="bg-blue-800 p-6">
                    <h1 className="text-2xl font-bold text-white">Gestión de Autos</h1>
                </div>

                <div className="p-6 border-b border-gray-200">
                    <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                        <div className="flex flex-wrap gap-3">
                            <button className="bg-blue-800 hover:bg-blue-900 text-white px-4 py-2 rounded-md transition" onClick={() => { setCurrentVehicle({}); setShowModal(true); }}> 
                                Agregar Auto
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
                            <select className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800 focus:outline-none"
                                value={searchBy} onChange={(e) => { setSearchBy(e.target.value); setSearchTerm("");}}>
                                <option value="">Buscar por:</option>
                                <option value="brand">Marca</option>
                                <option value="model">Modelo</option>
                                <option value="plate">Placa</option>
                                <option value="year">Año</option>
                            </select>
                            {searchBy && (
                                <input type="text" placeholder={`Buscar por ${fieldTranslations[searchBy]}...`}
                                    className="px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-800 focus:outline-none" 
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}/>
                            )}
                        </div>
                    </div>
                </div>

                {/* Tabla de autos */}
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Código</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Marca</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Modelo</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Placa</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Año</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Color</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {filteredVehicles.map((vehicle) => (
                                <tr key={vehicle.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{vehicle.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{vehicle.brand}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{vehicle.model}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{vehicle.plate}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{vehicle.year}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{vehicle.color}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                        {/* pasar la data del usuario */}
                                        <button className="text-blue-800 hover:text-blue-900 mr-3" onClick={() => handleEdit(vehicle)}>Editar</button>
                                        <button className="text-red-600 hover:text-red-800" onClick={() => handleDelete(vehicle.id)}>Eliminar</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Cars