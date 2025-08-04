import api from "../api/api";

export const getCars = async () => {
  try {
    const response = await api.get("/cars");
    return response.data;
  } catch (error) {
    console.error("Error obteniendo vehículos:", error);
    throw error;
  }
};

export const createCars = async (carsData, user) => {
    await api.post("/cars", {
    "brand": carsData.brand,
    "model": carsData.model,
    "plate": carsData.plate,
    "year": carsData.year,
    "color": carsData.color,
    "state": 0,
    "user": {
        "id": user.id
    }
  });
};

export const editCars = async (carsData, user) => {
    await api.put(`/cars/${carsData.id}`, {
    "brand": carsData.brand,
    "model": carsData.model,
    "plate": carsData.plate,
    "year": carsData.year,
    "color": carsData.color,
    "state": 0,
    "user": {
        "id": user.id
    }
  });
};

export const deleteCars = async (id) => {
  try {
    const response = await api.put(`/cars/${id}/delete`,{ state: 1 });
    return response.data;
  } catch (error) {
    console.error("Error eliminando vehículos:", error);
    throw error;
  }
};