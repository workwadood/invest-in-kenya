import React, { useState } from "react";
import Modal from "./NewsModal";
import { Colors, NEWS_CATEGORIES } from "../../utils/Data";
import { FiUpload } from "react-icons/fi";
import Swal from "sweetalert2"; // ✅ Added for success popup

const NewsFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: NEWS_CATEGORIES[0],
    content: "",
    investmentAmount: "",
    image: null,
    sourceLink: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData({
      ...formData,
      [name]: name === "image" ? files[0] : value,
    });

    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  };

  const validate = () => {
    let newErrors = {};
    if (!formData.title.trim()) newErrors.title = "Article Title is required.";
    if (!formData.content.trim())
      newErrors.content = "News Content is required.";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const submissionData = {
      title: formData.title,
      content: formData.content,
      category: formData.category,
      sourceLink: formData.sourceLink,
      investmentAmount: formData.investmentAmount || 0,
      image: formData.image,
    };

    onSubmit(submissionData);

    // ✅ SweetAlert2 success popup
    Swal.fire({
      title: "🎉 Article Submitted!",
      text: "Your article has been successfully submitted.",
      icon: "success",
      confirmButtonColor: Colors.primary,
      confirmButtonText: "OK",
    });

    // Reset form and close modal
    setFormData({
      title: "",
      category: NEWS_CATEGORIES[0],
      content: "",
      investmentAmount: "",
      image: null,
      sourceLink: "",
    });

    onClose();
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title=" Submit New Article">
      <form onSubmit={handleSubmit} className="space-y-5 p-1">
        {/* Title */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            Article Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="title"
            placeholder="Enter your article title..."
            value={formData.title}
            onChange={handleChange}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-[${Colors.primary}] focus:border-transparent transition ${
              errors.title ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.title && (
            <p className="text-red-500 text-xs mt-1">{errors.title}</p>
          )}
        </div>

        {/* Category / Source / Investment */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Category
            </label>
            <select
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
            >
              {NEWS_CATEGORIES.map((cat) => (
                <option
                  key={cat}
                  value={cat}
                  disabled={cat === NEWS_CATEGORIES[0]}
                >
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Source Link
            </label>
            <input
              type="url"
              name="sourceLink"
              placeholder="https://example.com/source"
              value={formData.sourceLink}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-1">
              Investment Amount
            </label>
            <input
              type="number"
              name="investmentAmount"
              placeholder="Enter amount (optional)"
              value={formData.investmentAmount}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-lg px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-[#D4AF37] focus:border-transparent transition"
            />
          </div>
        </div>

        {/* Content */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-1">
            News Content <span className="text-red-500">*</span>
          </label>
          <textarea
            name="content"
            placeholder="Write your detailed article content here..."
            value={formData.content}
            onChange={handleChange}
            rows={5}
            className={`w-full border rounded-lg px-3 py-2.5 text-sm shadow-sm focus:ring-2 focus:ring-[${Colors.primary}] focus:border-transparent transition ${
              errors.content ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.content && (
            <p className="text-red-500 text-xs mt-1">{errors.content}</p>
          )}
        </div>

        {/* Media Upload */}
        <div>
          <label className="block text-sm font-semibold text-gray-800 mb-2">
            Upload Media (Image)
          </label>
          <label className="flex items-center justify-center border-2 border-dashed border-gray-300 rounded-lg py-4 px-4 cursor-pointer hover:bg-gray-50 transition">
            <FiUpload className="text-[#D4AF37] mr-2" size={20} />
            <span className="text-sm text-gray-600">
              {formData.image ? formData.image.name : "Click to upload image"}
            </span>
            <input
              type="file"
              name="image"
              onChange={handleChange}
              accept="image/*,video/*"
              className="hidden"
            />
          </label>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 pt-5 border-t border-gray-100">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 border rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-100 transition"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-5 py-2.5 text-white text-sm font-semibold rounded-lg shadow-md hover:opacity-90 transition"
            style={{ backgroundColor: Colors.primary }}
          >
            Submit Article
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default NewsFormModal;
