import { useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import ImagePicker from "../ImagePicker.jsx";
import { fetchSelectableImages } from "../../util/http.js";
import ErrorBlock from "../UI/ErrorBlock.jsx";
import DropdownBar from "../DropdownBar.jsx";

export default function EventForm({ inputData, onSubmit, children }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);
  const [cuartos, setCuartos] = useState("");
  const [baños, setBaños] = useState("");
  const [precio, setPrecio] = useState("");
  const [estado, setEstado] = useState(""); // Por ejemplo: "nuevo", "usado"
  const [accion, setAccion] = useState(""); // Por ejemplo: "venta", "renta"
  const [m_terreno, setTerreno] = useState("");
  const [m_construccion, setConstruccion] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");

  const mutation = useMutation({
    mutationFn: async (formData) => {
      const response = await fetch("http://localhost:3000/propiedades", {
        method: "POST",
        body: formData,
      });

      if (!response.ok) {
        throw new Error("Error al subir la propiedad");
      }

      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["propiedades"]);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("title", title);
    formData.append("description", description);
    formData.append("cuartos", cuartos);
    formData.append("baños", baños);
    formData.append("precio", precio);
    formData.append("estado", estado);
    formData.append("accion", accion);
    formData.append("m_construccion", m_construccion);
    formData.append("m_terreno", m_terreno);
    if (image) formData.append("image", image);

    mutation.mutate(formData);
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          placeholder="Descripción"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <textarea
          placeholder="m2 terreno"
          value={m_terreno}
          onChange={(e) => setTerreno(e.target.value)}
        />
        <textarea
          placeholder="m2 construcción"
          value={m_construccion}
          onChange={(e) => setConstruccion(e.target.value)}
        />
        <input
          type="number"
          placeholder="Cuartos"
          value={cuartos}
          onChange={(e) => setCuartos(e.target.value)}
        />
        <input
          type="number"
          placeholder="Baños"
          value={baños}
          onChange={(e) => setBaños(e.target.value)}
        />
        <input
          type="number"
          placeholder="Precio"
          value={precio}
          onChange={(e) => setPrecio(e.target.value)}
        />
        <input
          type="text"
          placeholder="Estado"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        />
        <input
          type="text"
          placeholder="Acción"
          value={accion}
          onChange={(e) => setAccion(e.target.value)}
        />
        <input
          type="text"
          placeholder="Ubicación"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />

        <input type="file" onChange={(e) => setImage(e.target.files[0])} />
        <button type="submit" disabled={mutation.isLoading}>
          {mutation.isLoading ? "Subiendo..." : "Subir Propiedad"}
        </button>
      </form>

      {mutation.isError && (
        <p style={{ color: "red" }}>Error: {mutation.error.message}</p>
      )}
      {mutation.isSuccess && <p>Propiedad subida correctamente!</p>}
    </div>
  );
}
