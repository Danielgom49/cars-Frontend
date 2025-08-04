import { useState } from "react";

const FormCar = ({ onClose, onSubmit, initialData = {} }) => {
    const [formData, setFormData] = useState({
        id: initialData?.id || null,
        brand: initialData?.brand || "",
        model: initialData?.model || "",
        plate: initialData?.plate || "",
        year: initialData?.year || "",
        color: initialData?.color || "",
        user_id: initialData?.user_id || ""
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmitForm = (e) => {
        e.preventDefault();
        onSubmit(formData);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-2xl w-full max-w-md border-2 border-blue-700">
                <div className="bg-blue-700 p-4 rounded-t-lg flex justify-between items-center">
                    <h2 className="text-xl font-bold text-white"> {initialData.id ? "Editar Vehículo" : "Nuevo Vehículo"} </h2>
                    <button onClick={onClose} className="text-white hover:text-gray-200 text-2xl"> &times; </button>
                </div>

                <form onSubmit={handleSubmitForm} className="p-6 space-y-4">
                    {/* Marca */}
                    <div>
                        <label className="block text-gray-700 mb-1"> Marca <span className="text-red-500">*</span> </label>
                        <input type="text" name="brand" value={formData.brand} onChange={handleChange} maxLength="50" required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-700 focus:outline-none"
                            placeholder="Ej: Toyota"/>
                    </div>

                    {/* Modelo */}
                    <div>
                        <label className="block text-gray-700 mb-1"> Modelo <span className="text-red-500">*</span> </label>
                        <input type="text" name="model" value={formData.model} onChange={handleChange} maxLength="50" required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-700 focus:outline-none"
                            placeholder="Ej: Corolla" />
                    </div>

                    {/* Placa */}
                    <div>
                        <label className="block text-gray-700 mb-1"> Placa <span className="text-red-500">*</span> </label>
                        <input type="text" name="plate" value={formData.plate} onChange={handleChange} maxLength="50" required
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-700 focus:outline-none uppercase"
                            placeholder="Ej: ABC123" />
                    </div>

                    {/* Año y Color en fila */}
                    <div className="grid grid-cols-2 gap-4">
                        {/* Año */}
                        <div>
                            <label className="block text-gray-700 mb-1">Año</label>
                            <input type="number" name="year" value={formData.year} onChange={handleChange} min="1900" max={new Date().getFullYear() + 1}
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-700 focus:outline-none"
                                placeholder="Ej: 2020" />
                        </div>
                        {/* Color */}
                        <div>
                            <label className="block text-gray-700 mb-1"> Color <span className="text-red-500">*</span> </label>
                            <div className="flex items-center">
                                <input type="text" name="color" value={formData.color} onChange={handleChange} maxLength="50" required className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-700 focus:outline-none" 
                                placeholder="Rojo" />
                            </div>
                        </div>
                    </div>

                    {/* Botones */}
                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50">
                            Cancelar
                        </button>
                        <button type="submit" className="px-4 py-2 bg-blue-700 hover:bg-blue-700 text-white rounded-md">
                            {initialData.id ? "Guardar Cambios" : "Guardar Auto"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default FormCar