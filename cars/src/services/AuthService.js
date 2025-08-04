import api from "../api/api";

export const login = async (data) => {
  try {
    const response = await api.post("/auth/login", {
      username: data.username,
      password: data.password
    });
      
    return {
      token: response.data,
    };
  } catch (error) {
    console.error("Error en login:", error.response?.data || error.message);
    throw error;
  }
};

export const register = async (userData) => {
    const response = await api.post("/users/register", {
      email: userData.email,
      username: userData.username,
      password: userData.password
  });
  return response.data;
};

export const getProfile = async (id) => {
  try {
    const response = await api.get(`/users/${id}`); 
    return response.data; 
  } catch (error) {
    console.error("Error obteniendo perfil:", error);
    throw error;
  }
};

export const editUser = async (data, user) => {
  try {
    const response = await api.put(`/users/${user.id}`, {
      username: data.username,
      email: data.email,
      password: data.password
    });
      
    return { ...response.data, id: user.id };
  } catch (error) {
    console.error("Error en login:", error.response?.data || error.message);
    throw error;
  }
};
