// Define la API Key en una constante
// export const API_KEY = "09234KASKMC_023"; // Reemplaza con tu clave real

export async function fetchEvents({ signal, searchTerm, max, propiedad }) {
  // Construir la URL con los parámetros de búsqueda
  // para online : let url = "https://stateback-api.onrender.com/proxy/search";
  // para offline : let url = "http:localhost:3000/proxy/search";
  let url = "http:localhost:3000/proxy/search";

  const params = new URLSearchParams();
  if (searchTerm) {
    params.append("search", searchTerm);
  }
  if (max) {
    params.append("max", max);
  }
  if (propiedad) {
    params.append("propiedad", propiedad);
  }

  // Agregar los parámetros a la URL
  url = `${url}?${params.toString()}`;

  // Incluir el header con la API Key
  const response = await fetch(url, {
    signal: signal,
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = new Error("An error occurred while fetching the events");
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { events } = await response.json();

  return events;
}

export const fetchRecentProperties = async () => {
  // 1* inicia el fetch
  // online:  const url = "https://state-proxy.onrender.com/proxy/recent-properties";
  // offline: const url = "http://localhost:3000/proxy/recent-properties";
  const url = "http://localhost:3000/proxy/recent-properties";

  try {
    const response = await fetch(url, {
      headers: {
        "Content-Type": "application/json",
      },
    });

    if (!response.ok) {
      throw new Error(
        `Error ${response.status}: No se pudieron obtener las propiedades recientes`
      );
    }

    const data = await response.json();
    return data.properties || []; // Si no hay propiedades, devuelve un array vacío
  } catch (error) {
    console.error("Error en fetchRecentProperties:", error.message);
    return []; // Retorna un array vacío en caso de error
  }
};

export async function createNewEvent(eventData) {
  // online const url = `https://stateback-api.onrender.com/events`;
  // offline const url = `http://localhost:3000/events`;
  const response = await fetch(`https://localhost:3000/events`, {
    method: "POST",
    body: JSON.stringify(eventData),
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = new Error("An error occurred while creating the event");
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { event } = await response.json();

  return event;
}

export async function fetchEventById(id) {
  // online const response = await fetch(`https://stateback-api.onrender.com/events/${id}`);
  // offline const url = await fetch(`http://localhost:3000/events/${id}`);
  const response = await fetch(`https://localhost:3000/proxy/search/${id}`);
  if (!response.ok) {
    throw new Error("Failed to fetch event");
  }
  return await response.json();
}

export async function fetchSelectableImages({ signal }) {
  const response = await fetch(`https://localhost:3000/events/images`, {
    signal,
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!response.ok) {
    const error = new Error("An error occurred while fetching the images");
    error.code = response.status;
    error.info = await response.json();
    throw error;
  }

  const { images } = await response.json();

  return images;
}
