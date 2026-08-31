// La función `authenticate` no cambia
export function authenticate(token) {
  sessionStorage.setItem("auth_token", token);
}

// La función `isAuthenticated` no cambia
export function isAuthenticated() {
  return !!sessionStorage.getItem("auth_token");
}

// Nueva función de logout que usa fetch
export async function logout() {
  try {
    const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000/api";
    await fetch(`${API_URL}/login/logout`, {
      method: "POST",
    });
  } catch (err) {
    console.error("Error al hacer logout en el servidor:", err);
  } finally {
    sessionStorage.removeItem("auth_token");
    window.location.href = "/";
    console.log("Sesión cerrada. Redirigiendo a la página principal.");
  }
}

// La función `getToken` no cambia
export function getToken() {
  return sessionStorage.getItem("auth_token");
}
