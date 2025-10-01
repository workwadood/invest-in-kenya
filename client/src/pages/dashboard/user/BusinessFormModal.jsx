// BusinessFormModal.jsx
import React, { useState } from "react";
import Modal from "./NewsModal"; // reuse same modal wrapper
import { FiUpload } from "react-icons/fi";
import { Colors } from "../../../utils/Data";

const BusinessFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    businessName: "",
    description: "",
    validFrom: "",
    validTo: "",
    media: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "media" && files) {
      setFormData({ ...formData, media: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.businessName || !formData.description) {
      console.error("Please fill in required fields.");
      return;
    }
    onSubmit(formData);
    setFormData({
      title: "",
      businessName: "",
      description: "",
      validFrom: "",
      validTo: "",
      media: null,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Business Promotion">
      <p className="text-gray-600 mb-4 text-sm">
        Fill in the details of your business promotion.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Promotion Title */}
        <div>
          <label htmlFor="title" className="block text-sm font-semibold text-gray-800 mb-1">
            Promotion Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="e.g., Summer Sale 50% Off"
            value={formData.title}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition shadow-sm text-sm"
          />
        </div>

        {/* Business Name */}
        <div>
          <label htmlFor="businessName" className="block text-sm font-semibold text-gray-800 mb-1">
            Business Name
          </label>
          <input
            type="text"
            id="businessName"
            name="businessName"
            placeholder="e.g., ABC Clothing Store"
            value={formData.businessName}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition shadow-sm text-sm"
          />
        </div>

        {/* Description */}
        <div>
          <label htmlFor="description" className="block text-sm font-semibold text-gray-800 mb-1">
            Promotion Details
          </label>
          <textarea
            id="description"
            name="description"
            placeholder="Describe your promotion or business offer..."
            value={formData.description}
            onChange={handleChange}
            rows={3}
            required
            className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition shadow-sm text-sm resize-y"
          />
        </div>

        {/* Validity Dates */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="validFrom" className="block text-sm font-semibold text-gray-800 mb-1">
              Valid From
            </label>
            <input
              type="date"
              id="validFrom"
              name="validFrom"
              value={formData.validFrom}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition text-sm"
            />
          </div>
          <div>
            <label htmlFor="validTo" className="block text-sm font-semibold text-gray-800 mb-1">
              Valid To
            </label>
            <input
              type="date"
              id="validTo"
              name="validTo"
              value={formData.validTo}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition text-sm"
            />
          </div>
        </div>

        {/* Media Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">Media (Optional)</label>
          <div className="w-full border-2 border-dashed border-gray-300 rounded-md p-4 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition bg-gray-50">
            <input
              type="file"
              name="media"
              onChange={handleChange}
              className="hidden"
              id="business-media-upload"
              accept="image/*,video/*"
            />
            <label
              htmlFor="business-media-upload"
              className="flex flex-col items-center text-gray-500 cursor-pointer"
            >
              <FiUpload className="w-6 h-6 text-blue-400 mb-1" />
              <span className="text-xs font-medium text-gray-700">Click to upload media</span>
              {formData.media && (
                <span className="text-xs text-blue-600 mt-1 font-semibold">{formData.media.name}</span>
              )}
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-end sm:space-x-2 space-y-2 sm:space-y-0 pt-3 border-t border-gray-100 mt-4">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 border border-gray-300 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-100 transition shadow-sm"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-4 py-1.5 text-white text-sm font-semibold rounded-md shadow-md transition hover:opacity-90 transform hover:scale-[1.02]"
            style={{ backgroundColor: Colors.primary }}
          >
            Submit Promotion
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default BusinessFormModal;
