import { getToken, logout } from "../components/auth/auth";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";

async function refreshAccessToken() {
  try {
    const response = await fetch(`${API_URL}/login/refresh`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      // Las cookies se envían automáticamente con el navegador
    });

    if (!response.ok) {
      throw new Error("No se pudo refrescar el token");
    }

    const data = await response.json();
    sessionStorage.setItem("auth_token", data.accessToken);
    return data.accessToken;
  } catch (error) {
    console.error("Error al refrescar el token:", error);
    logout(); // Si falla, cerramos la sesión
    throw error;
  }
}

export async function fetchWithAuth(url, options = {}) {
  let token = getToken();

  // Prepara los headers para la primera solicitud
  const headers = {
    ...options.headers,
    Authorization: `Bearer ${token}`,
  };

  try {
    const response = await fetch(url, { ...options, headers });

    // Si el token expiró (status 401) y no es la solicitud de refresh
    if (response.status === 401 && url !== `${API_URL}/login/refresh`) {
      console.log("Token expirado. Intentando refrescar...");

      // Intentar refrescar el token
      const newToken = await refreshAccessToken();

      // Reintentar la solicitud original con el nuevo token
      headers["Authorization"] = `Bearer ${newToken}`;
      const newResponse = await fetch(url, { ...options, headers });

      return newResponse;
    }

    return response;
  } catch (error) {
    console.error("Error en la solicitud:", error);
    throw error;
  }
}
