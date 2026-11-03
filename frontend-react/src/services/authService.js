const URL_BASE = import.meta.env.VITE_API_URL;

export async function registrarUsuario(datos) {
  const respuesta = await fetch(`${URL_BASE}/v1/auth/registro`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datos)
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.error || "Error al registrar el usuario");
  }

  return resultado;
}

export async function iniciarSesion(datos) {
  const respuesta = await fetch(`${URL_BASE}/v1/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(datos)
  });

  const resultado = await respuesta.json();

  if (!respuesta.ok) {
    throw new Error(resultado.error || "Error al iniciar sesión");
  }

  return resultado;
}