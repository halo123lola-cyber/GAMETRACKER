// src/api/api.js
const API_BASE_URL = 'http://localhost:3001/api'; // <--- ¡Asegúrate de que esta URL coincida con tu backend!

export const fetchData = async (endpoint, options = {}) => {
    const defaultHeaders = {
        'Content-Type': 'application/json',
        // 'Authorization': `Bearer ${localStorage.getItem('token')}`, // Si usas autenticación
    };

    const config = {
        ...options,
        headers: {
            ...defaultHeaders,
            ...options.headers,
        },
    };

    try {
        const response = await fetch(`${API_BASE_URL}/${endpoint}`, config);

        if (!response.ok) {
            let errorData = {};
            try {
                errorData = await response.json();
            } catch (parseError) {
                // Si la respuesta no es JSON, usa el texto de estado
                errorData.message = response.statusText;
            }
            throw new Error(errorData.message || `Error ${response.status}: ${response.statusText}`);
        }

        // Si la respuesta es 204 No Content (como en DELETE exitoso), no intentes parsear JSON
        if (response.status === 204) {
            return null;
        }

        return await response.json();
    } catch (error) {
        console.error(`Error en la llamada a la API (${endpoint}):`, error);
        throw error; // Propaga el error para que los componentes puedan manejarlo
    }
};