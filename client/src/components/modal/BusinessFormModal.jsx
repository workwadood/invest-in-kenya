import React, { useState } from "react";
import Modal from "./NewsModal";
import {
  businessFormInitialValues,
  businessFormFields,
  dateFields,
  businessFormStyle,
} from "../../utils/Data";

const BusinessFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState(businessFormInitialValues);
  // State for managing validation errors
  const [errors, setErrors] = useState({});
  // Assuming businessFormStyle.uploadIcon is a React component
  const UploadIcon = businessFormStyle.uploadIcon;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === "image" ? files[0] : value,
    });

    // Clear the error for the field being changed
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  };

  // Validation function
  const validate = () => {
    let newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Promotion title is required.";
    }
    if (!formData.businessName.trim()) {
      newErrors.businessName = "Business name is required.";
    }
    if (!formData.description.trim()) {
      newErrors.description = "Promotion details are required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      alert(
        "Please fill all required fields (title, business name, and details)."
      );
      return;
    }

    const submissionData = {
      title: formData.title.trim(),
      businessName: formData.businessName.trim(),
      investmentAmount: formData.investmentAmount || 0,
      content: formData.description.trim(), // ✅ backend expects 'content'
      validFrom: formData.validFrom,
      validTo: formData.validTo,
      image: formData.image,
    };

    console.log("📨 Submitting:", submissionData); // ✅ Add this for testing

    onSubmit(submissionData);

    // ✅ Move reset + close AFTER onSubmit is complete
    setTimeout(() => {
      setFormData(businessFormInitialValues);
      setErrors({});
      onClose();
    }, 500);
  };

  // Helper to determine if a field is required
  const isRequired = (name) => ["title", "businessName"].includes(name);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Business Promotion">
      {/* Changed space-y-3 to space-y-2 for tighter vertical spacing */}
      <form onSubmit={handleSubmit} className="space-y-2">
        {businessFormFields.map(
          ({ label, name, placeholder, type = "text" }) => (
            <div key={name}>
              <label className="block text-sm font-semibold mb-1">
                {label}{" "}
                {isRequired(name) && <span className="text-red-500">*</span>}
              </label>
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                // Removed 'required' attribute to use custom validation
                className={`w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500
                  ${
                    errors[name]
                      ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-gray-300 focus:border-blue-500"
                  }`}
              />
              {errors[name] && (
                <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
              )}
            </div>
          )
        )}

        {/* Description Field */}
        <div>
          <label className="block text-sm font-semibold mb-1">
            Promotion Details <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            rows={3} // Keeping rows=3 is good for a compact size
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your promotion..."
            // Removed 'required' attribute to use custom validation
            className={`w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500
              ${
                errors.description
                  ? "border-red-500 focus:border-red-500 focus:ring-1 focus:ring-red-500"
                  : "border-gray-300 focus:border-blue-500"
              }`}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

        {/* Dates Field */}
        {/* Changed gap-3 to gap-2 for tighter spacing */}
        <div className="grid grid-cols-2 gap-2">
          {dateFields.map(({ name, label }) => (
            <div key={name}>
              <label className="block text-sm font-semibold mb-1">
                {label}
              </label>
              <input
                type="date"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:border-blue-500 border-gray-300"
              />
            </div>
          ))}
        </div>

        {/* Media Upload */}
        <div>
          <label className="block text-sm font-semibold mb-1">
            Media (Optional)
          </label>
          {/* Changed p-3 to p-2 for a smaller upload box */}
          <label
            htmlFor="upload"
            className="w-full border-2 border-dashed rounded-md p-2 flex flex-col items-center text-gray-500 cursor-pointer hover:border-blue-500 bg-gray-50 border-gray-300"
          >
            {/* Kept icon size the same for visibility */}
            <UploadIcon className="w-5 h-5 text-blue-400 mb-1" />
            <span className="text-xs">Click to upload media</span>
            {formData.media && (
              <span className="text-xs text-blue-600 mt-1">
                {formData.media.name}
              </span>
            )}
          </label>
          <input
            id="upload"
            type="file"
            name="image" // ✅ changed from 'media' to 'image'
            onChange={handleChange}
            accept="image/*,video/*"
            className="hidden"
          />
        </div>

        {/* Buttons */}
        {/* Changed pt-2 to pt-1 for slightly less padding above buttons */}
        <div className="flex justify-end gap-2 pt-1 border-t">
          <button
            type="button"
            onClick={onClose}
            // Kept button padding the same for good click area
            className="px-4 py-1.5 text-sm border rounded-md text-gray-700 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            type="submit"
            // Kept button padding the same for good click area
            className="px-4 py-1.5 text-sm text-white rounded-md"
            style={{ backgroundColor: businessFormStyle.colors }}
          >
            Submit
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default BusinessFormModal;
