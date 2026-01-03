import React, { useContext } from "react";
import { AppContext } from "./context";
import { FaTimes } from "react-icons/fa";

const Modal = () => {
  const { isModalOpen, closeModal } = useContext(AppContext);

  return (
    <div className={`modal-overlay ${isModalOpen && "show-modal"}`}>
      <div className="modal-container">
        <button className="close-modal-btn" onClick={closeModal}>
          <FaTimes />
        </button>
        <h3>modal content</h3>
      </div>
    </div>
  );
};

export default Modal;
