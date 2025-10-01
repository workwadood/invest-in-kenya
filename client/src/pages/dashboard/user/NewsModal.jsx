// Modal.jsx
import React, { useEffect } from "react";
import { Colors } from "../../../utils/Data"; 
import { FiX } from "react-icons/fi";

const Modal = ({ isOpen, onClose, title, children }) => {
  // Hide scrollbar when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-8 backdrop-blur-md bg-black/30">
      <div
        className="
          bg-white rounded-2xl md:rounded-3xl shadow-2xl 
          w-full max-w-md sm:max-w-lg md:max-w-2xl 
          h-[95vh] sm:h-auto 
          transform transition-all overflow-hidden border-t-4
          flex flex-col
        "
        style={{ borderColor: Colors.primary }}
      >
        {/* Modal Header */}
        <div className="p-4 sm:p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-gray-400 hover:bg-gray-100 hover:text-gray-700 transition"
            aria-label="Close modal"
          >
            <FiX className="w-6 h-6" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 md:p-8 overflow-y-auto flex-1">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Modal;
