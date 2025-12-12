import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";

export default function Modal({ children, onClose }) {
  const dialog = useRef();

  useEffect(() => {
    const modal = dialog.current;
    modal.showModal();

    // Close the modal if clicked outside its content
    const handleClickOutside = (event) => {
      if (event.target === modal) {
        onClose();
      }
    };

    modal.addEventListener("click", handleClickOutside);

    return () => {
      modal.removeEventListener("click", handleClickOutside);
      modal.close();
    };
  }, [onClose]);

  return createPortal(
    <dialog className="modal" ref={dialog}>
      <span className="publicity_close" onClick={onClose}>
        <i className="fa fa-window-close-o" aria-hidden="true"></i>
      </span>
      {children}
    </dialog>,
    document.getElementById("modal")
  );
}
