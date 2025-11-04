import React, { useState } from "react";
import Modal from "./NewsModal";
import Swal from "sweetalert2";
import {
  businessFormInitialValues,
  businessFormFields,
  dateFields,
  businessFormStyle,
} from "../../utils/Data";

const BusinessFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState(businessFormInitialValues);
  const [errors, setErrors] = useState({});
  const UploadIcon = businessFormStyle.uploadIcon;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === "image" ? files[0] : value,
    });
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Promotion title is required.";
    if (!formData.businessName.trim())
      newErrors.businessName = "Business name is required.";
    if (!formData.description.trim())
      newErrors.description = "Promotion details are required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) {
      Swal.fire({
        icon: "error",
        title: "Incomplete Form",
        text: "Please fill all required fields (title, business name, and details).",
        confirmButtonColor: "#D4AF37",
      });
      return;
    }

    const submissionData = {
      title: formData.title.trim(),
      businessName: formData.businessName.trim(),
      investmentAmount: formData.investmentAmount || 0,
      content: formData.description.trim(),
      validFrom: formData.validFrom,
      validTo: formData.validTo,
      image: formData.image,
    };

    console.log("📨 Submitting:", submissionData);
    onSubmit(submissionData);

    // ✅ Success alert
    Swal.fire({
      icon: "success",
      title: "Submitted Successfully!",
      text: "Your business promotion has been submitted for review.",
      showConfirmButton: false,
      timer: 2000,
      background: "#fff",
      color: "#333",
      iconColor: "#D4AF37",
    });

    setTimeout(() => {
      setFormData(businessFormInitialValues);
      setErrors({});
      onClose();
    }, 500);
  };

  const isRequired = (name) => ["title", "businessName"].includes(name);

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add Business Promotion">
      <form onSubmit={handleSubmit} className="space-y-2">
        {businessFormFields.map(
          ({ label, name, placeholder, type = "text" }) => (
            <div key={name}>
              <label className="block text-sm font-semibold mb-1">
                {label} {isRequired(name) && <span className="text-red-500">*</span>}
              </label>
              <input
                type={type}
                name={name}
                value={formData[name]}
                onChange={handleChange}
                placeholder={placeholder}
                className={`w-full border rounded-md px-3 py-2 text-sm focus:outline-none ${
                  errors[name]
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300 focus:border-blue-500"
                }`}
              />
              {errors[name] && (
                <p className="text-red-500 text-xs mt-1">{errors[name]}</p>
              )}
            </div>
          )
        )}

        <div>
          <label className="block text-sm font-semibold mb-1">
            Promotion Details <span className="text-red-500">*</span>
          </label>
          <textarea
            name="description"
            rows={3}
            value={formData.description}
            onChange={handleChange}
            placeholder="Describe your promotion..."
            className={`w-full border rounded-md px-3 py-2 text-sm focus:outline-none ${
              errors.description
                ? "border-red-500 focus:ring-red-500"
                : "border-gray-300 focus:border-blue-500"
            }`}
          />
          {errors.description && (
            <p className="text-red-500 text-xs mt-1">{errors.description}</p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-2">
          {dateFields.map(({ name, label }) => (
            <div key={name}>
              <label className="block text-sm font-semibold mb-1">{label}</label>
              <input
                type="date"
                name={name}
                value={formData[name]}
                onChange={handleChange}
                className="w-full border rounded-md px-3 py-2 text-sm border-gray-300 focus:border-blue-500 focus:outline-none"
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Media (Optional)
          </label>
          <label
            htmlFor="upload"
            className="w-full border-2 border-dashed rounded-md p-2 flex flex-col items-center text-gray-500 cursor-pointer hover:border-blue-500 bg-gray-50 border-gray-300"
          >
            <UploadIcon className="w-5 h-5 text-blue-400 mb-1" />
            <span className="text-xs">Click to upload media</span>
            {formData.image && (
              <span className="text-xs text-blue-600 mt-1">
                {formData.image.name}
              </span>
            )}
          </label>
          <input
            id="upload"
            type="file"
            name="image"
            onChange={handleChange}
            accept="image/*,video/*"
            className="hidden"
          />
        </div>

        <div className="flex justify-end gap-2 pt-1 border-t">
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
