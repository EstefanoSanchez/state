import { useState } from "react";

// 1. Estado inicial separado fuera del componente
const INITIAL_FORM_DATA = {
  title: "",
  inmueble: "",
  precio: "",
  location: "",
  estado: "",
  accion: "",
  cuartos: "",
  baños: "",
  m_construccion: "",
  m_terreno: "",
  description: "",
  exterioresText: "",
  interioresText: "",
  amenidadesText: "",
  extrasText: "",
};

// 2. Función utilitaria para convertir texto "a, b, c" en ["a", "b", "c"]
const parseCommaSeparated = (text = "") =>
  text
    .split(/\s*,\s*/) // separa por coma, ignorando espacios
    .filter(Boolean); // elimina strings vacíos

function PropertyForm({ password, onBack }) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [queuedImages, setQueuedImages] = useState([]);

  // 3. Manejador genérico de inputs
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // 4. Manejo de imágenes
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setQueuedImages((prev) => [...prev, file]);
  };

  const removeQueuedImage = (index) => {
    setQueuedImages((prev) => prev.filter((_, i) => i !== index));
  };

  const uploadImages = async () => {
    if (queuedImages.length === 0) return [];

    try {
      const formDataImages = new FormData();
      queuedImages.forEach((file) => {
        formDataImages.append("images", file);
      });
      formDataImages.append("password", password);

      const response = await fetch(
        //online "https://stateback-api.onrender.com/admin/upload",
        //offline "http://localhost:4000/admin/upload",
        "http://localhost:4000/admin/upload",
        {
          method: "POST",
          body: formDataImages,
        }
      );

      if (!response.ok) {
        throw new Error("Error al subir las imágenes");
      }

      const result = await response.json();
      return result.imageUrls;
    } catch (error) {
      console.error("Error al subir las imágenes:", error);
      alert("Error al subir las imágenes");
      return [];
    }
  };

  // 5. Submit del formulario
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const imageUrls = await uploadImages();

      // 5.1 Armamos el objeto final que espera el backend
      const finalData = {
        ...formData,
        exteriores: parseCommaSeparated(formData.exterioresText),
        interiores: parseCommaSeparated(formData.interioresText),
        amenidades: parseCommaSeparated(formData.amenidadesText),
        extras: parseCommaSeparated(formData.extrasText),
        image: imageUrls,
      };

      console.log("Datos a enviar:", { data: finalData });

      const response = await fetch(
        //online "https://stateback-api.onrender.com/admin/add",
        //offline "http://localhost:4000/admin/add",
        "http://localhost:4000/admin/add",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ password, data: finalData }),
        }
      );

      if (!response.ok) {
        throw new Error("Error al enviar el formulario");
      }

      alert("Inmueble agregado correctamente");

      // 5.2 Reset del formulario
      setFormData(INITIAL_FORM_DATA);
      setQueuedImages([]);
    } catch (error) {
      console.error("Error al enviar el formulario:", error);
      alert("Error al enviar el formulario");
    }
  };

  return (
    <div className="admin-page">
      <h1>Subir Nuevo Inmueble</h1>
      <button onClick={onBack}>Atrás</button>

      <form className="admin-inputs" onSubmit={handleSubmit}>
        {/* Campos básicos */}
        <div>
          <h2>Título</h2>
          <input
            type="text"
            name="title"
            placeholder="Título del inmueble"
            value={formData.title}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <h2>Tipo Inmueble</h2>
          <select
            name="inmueble"
            value={formData.inmueble}
            onChange={handleInputChange}
            required
          >
            <option value="">-- Elige una opción --</option>
            <option value="casa">Casa</option>
            <option value="departamento">Departamento</option>
            <option value="terreno">Terreno</option>
          </select>
        </div>

        <div>
          <h2>Precio</h2>
          <input
            type="text"
            name="precio"
            placeholder="Precio"
            value={formData.precio}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <h2>Estado</h2>
          <select
            name="estado"
            value={formData.estado}
            onChange={handleInputChange}
            required
          >
            <option value="">-- Elige una opción --</option>
            <option value="Nuevo">Nuevo</option>
            <option value="Pre-venta">Pre-venta</option>
            <option value="Habitada">Habitada</option>
          </select>
        </div>

        <div>
          <h2>Acción Comercial</h2>
          <select
            name="accion"
            value={formData.accion}
            onChange={handleInputChange}
            required
          >
            <option value="">-- Elige una opción --</option>
            <option value="Venta">Venta</option>
            <option value="Alquiler">Alquiler</option>
          </select>
        </div>

        <div>
          <h2>Cuartos</h2>
          <input
            type="number"
            name="cuartos"
            placeholder="Número de cuartos"
            value={formData.cuartos}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <h2>Baños</h2>
          <input
            type="number"
            name="baños"
            placeholder="Número de baños"
            value={formData.baños}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <h2>m² Construcción</h2>
          <input
            type="number"
            name="m_construccion"
            placeholder="Área de construcción"
            value={formData.m_construccion}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <h2>m² Terreno</h2>
          <input
            type="number"
            name="m_terreno"
            placeholder="Área del terreno"
            value={formData.m_terreno}
            onChange={handleInputChange}
            required
          />
        </div>

        <div>
          <h2>Descripción</h2>
          <input
            type="text"
            name="description"
            placeholder="Descripción del inmueble"
            value={formData.description}
            onChange={handleInputChange}
            required
          />
        </div>

        {/* Campos de listas (texto → arrays al enviar) */}
        <div className="admin-formoblig">
          <h1>Usar formato en gris obligatorio</h1>

          <div>
            <h2>Exteriores</h2>
            <input
              type="text"
              name="exterioresText"
              placeholder="jardín, parqueos, lavandería"
              value={formData.exterioresText}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <h2>Interiores</h2>
            <input
              type="text"
              name="interioresText"
              placeholder="estudio, sala de estar, cuarto de empleada"
              value={formData.interioresText}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <h2>Amenidades</h2>
            <input
              type="text"
              name="amenidadesText"
              placeholder="jacuzzi, parrilla, etc."
              value={formData.amenidadesText}
              onChange={handleInputChange}
            />
          </div>

          <div>
            <h2>Extras</h2>
            <input
              type="text"
              name="extrasText"
              placeholder="vigilancia, canchas tennis, etc."
              value={formData.extrasText}
              onChange={handleInputChange}
            />
          </div>

          {/* Imágenes */}
          <div>
            <h2>Imágenes</h2>
            <div style={{ position: "relative", display: "inline-block" }}>
              <button
                type="button"
                style={{
                  padding: "10px 15px",
                  backgroundColor: "#4CAF50",
                  color: "white",
                  border: "none",
                  borderRadius: "4px",
                }}
              >
                Seleccionar Imagen
              </button>
              <input
                type="file"
                onChange={handleImageChange}
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  opacity: 0,
                  width: "100%",
                  height: "100%",
                  cursor: "pointer",
                }}
              />
            </div>
          </div>
        </div>

        {/* Preview de imágenes */}
        {queuedImages.length > 0 && (
          <div style={{ marginTop: "20px" }}>
            <h4>Imágenes en cola para subir:</h4>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {queuedImages.map((file, index) => (
                <div
                  key={index}
                  style={{ position: "relative", marginBottom: "10px" }}
                >
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`Preview ${index}`}
                    style={{
                      width: "100px",
                      height: "100px",
                      objectFit: "cover",
                      borderRadius: "5px",
                    }}
                  />
                  <button
                    type="button"
                    onClick={() => removeQueuedImage(index)}
                    style={{
                      position: "absolute",
                      top: "-10px",
                      right: "-10px",
                      backgroundColor: "red",
                      color: "white",
                      borderRadius: "50%",
                      width: "24px",
                      height: "24px",
                      border: "none",
                      fontSize: "14px",
                      cursor: "pointer",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        <button type="submit" style={{ marginTop: "10px" }}>
          Subir
        </button>
      </form>
    </div>
  );
}

export default PropertyForm;
