
async function apiFetch(url, options = {}) {
  // Aquí podríamos agregar el JWT a todas las peticiones si fuera necesario
  // options.headers = { ...options.headers, 'Authorization': `Bearer ${token}` };

  try {
    const response = await fetch(url, options);

    // ---- ESTE ES EL INTERCEPTOR DE ERRORES ----
    // Si el servidor responde "No Autorizado" (por un token inválido o sesión expirada)
    if (response.status === 401) {
      console.error("Error de autorización. Redirigiendo al login.");
      // Redirigimos al usuario a la página de inicio de sesión
      window.location.href = '/KitchenLink/index.html'; 
      // Detenemos la ejecución para no procesar una respuesta vacía
      return Promise.reject('No autorizado');
    }

    // Si todo salió bien, continuamos
    return response.json(); // Devuelve los datos en formato JSON

  } catch (error) {
    console.error('Hubo un error en la petición fetch:', error);
    // Rechazamos la promesa para que el código que llamó a la función sepa que falló
    return Promise.reject(error);
  }
}