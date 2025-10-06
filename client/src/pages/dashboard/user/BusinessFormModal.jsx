// BusinessFormModal.jsx
import React, { useState } from "react";
import Modal from "./NewsModal";
import { FiUpload } from "react-icons/fi";
import { Colors } from "../../../utils/Data";

const BusinessFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    businessName: "",
    investment: "",
    description: "",
    validFrom: "",
    validTo: "",
    media: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === "media" ? files[0] : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.title || !formData.businessName || !formData.description) return;
    onSubmit(formData);
    setFormData({
      title: "",
      businessName: "",
      investment: "",
      description: "",
      validFrom: "",
      validTo: "",
      media: null,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Business Promotion">
      <form onSubmit={handleSubmit} className="space-y-3">
        {[
          { label: "Promotion Title", name: "title", placeholder: "e.g., Summer Sale 50% Off" },
          { label: "Business Name", name: "businessName", placeholder: "e.g., ABC Clothing Store" },
          { label: "Investment Amount", name: "investment", placeholder: "e.g., 50000", type: "number" },
        ].map(({ label, name, placeholder, type = "text" }) => (
          <div key={name}>
            <label className="block text-sm font-semibold mb-1">{label}</label>
            <input
              type={type}
              name={name}
              value={formData[name]}
              onChange={handleChange}
              placeholder={placeholder}
              required
              className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
            />
          </div>
        ))}

        <div>
          <label className="block text-sm font-semibold mb-1">Promotion Details</label>
          <textarea
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your promotion..."
            required
            className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="grid grid-cols-2 gap-3">
          {["validFrom", "validTo"].map((field, i) => (
            <div key={field}>
              <label className="block text-sm font-semibold mb-1">
                {i === 0 ? "Valid From" : "Valid To"}
              </label>
              <input
                type="date"
                name={field}
                value={formData[field]}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">Media (Optional)</label>
          <label
            htmlFor="upload"
            className="w-full border-2 border-dashed rounded-md p-3 flex flex-col items-center text-gray-500 cursor-pointer hover:border-blue-500 bg-gray-50"
          >
            <FiUpload className="w-5 h-5 text-blue-400 mb-1" />
            <span className="text-xs">Click to upload media</span>
            {formData.media && (
              <span className="text-xs text-blue-600 mt-1">{formData.media.name}</span>
            )}
          </label>
          <input
            id="upload"
            type="file"
            name="media"
            onChange={handleChange}
            accept="image/*,video/*"
            className="hidden"
          />
        </div>

        <div className="flex justify-end gap-2 pt-2 border-t">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 text-sm border rounded-md text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-1.5 text-sm text-white rounded-md"
            style={{ backgroundColor: Colors.primary }}
          >
            Submit
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default BusinessFormModal;
