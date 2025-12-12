import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export default function Modal2({ open, onClose, currentIndex, slides }) {
  const dialog = useRef(null);
  // Estado local para controlar el índice mostrado en el previewer.
  const [previewIndex, setPreviewIndex] = useState(currentIndex);

  // Sincronizamos el índice local cuando se abre el modal.
  useEffect(() => {
    if (open) {
      setPreviewIndex(currentIndex);
    }
  }, [open, currentIndex]);

  useEffect(() => {
    const modal = dialog.current;
    if (!modal) return;
    if (open) {
      modal.showModal();
    } else {
      modal.close();
    }

    const handleClickOutside = (event) => {
      if (event.target === modal) {
        onClose();
      }
    };

    modal.addEventListener("click", handleClickOutside);
    return () => {
      modal.removeEventListener("click", handleClickOutside);
    };
  }, [open, onClose]);

  // Funciones para navegar en las imágenes
  const handlePrev = (e) => {
    e.stopPropagation();
    setPreviewIndex((prevIndex) =>
      prevIndex === 0 ? slides.length - 1 : prevIndex - 1
    );
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setPreviewIndex((prevIndex) =>
      prevIndex === slides.length - 1 ? 0 : prevIndex + 1
    );
  };

  const modalContainer = document.getElementById("modal2");
  if (!modalContainer) return null;

  return createPortal(
    <dialog
      className="modal2"
      ref={dialog}
      style={{
        border: "none",
        background: "rgba(0, 0, 0, 0.8)",
        zIndex: 100,
        padding: 0,
      }}
    >
      <div
        style={{ position: "relative", textAlign: "center", color: "white" }}
      >
        {/* Botón Anterior */}
        <button
          onClick={handlePrev}
          style={{
            position: "fixed",
            top: "50%",
            left: "5%",
            transform: "translateY(-50%)",
            background: "transparent",
            border: "none",
            fontSize: "2rem",
            color: "white",
            cursor: "pointer",
          }}
        >
          &#9664;
        </button>

        {/* Imagen Preview */}
        <img
          src={slides[previewIndex]}
          alt={`Preview ${previewIndex}`}
          style={{ maxWidth: "100%", maxHeight: "95vh" }}
          loading="lazy"
        />

        {/* Botón Siguiente */}
        <button
          onClick={handleNext}
          style={{
            position: "fixed",
            top: "50%",
            right: "5%",
            transform: "translateY(-50%)",
            background: "transparent",
            border: "none",
            fontSize: "2rem",
            color: "white",
            cursor: "pointer",
          }}
        >
          &#9654;
        </button>

        {/* Botón Cerrar */}
        <button
          onClick={onClose}
          style={{
            position: "fixed",
            top: "3%",
            right: "2%",
            background: "transparent",
            border: "none",
            fontSize: "2rem",
            color: "white",
            cursor: "pointer",
          }}
        >
          &times;
        </button>
      </div>
    </dialog>,
    modalContainer
  );
}
