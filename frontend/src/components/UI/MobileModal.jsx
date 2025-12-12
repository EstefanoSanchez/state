import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import Header from "../Header";
export default function MobileModal({ children, onClose }) {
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
    <dialog className="mobile-modal" ref={dialog}>
      <div className="mobile-styling">
        {" "}
        <Header />
        <span className="publicity_close" onClick={onClose}>
          <i className="fa fa-window-close-o" aria-hidden="true"></i>
        </span>
        {children}
      </div>
    </dialog>,
    document.getElementById("mobile-modal")
  );
}
