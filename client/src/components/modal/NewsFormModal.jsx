// NewsFormModal.jsx
import React, { useState } from "react";
import Modal from "./NewsModal";
import { FiUpload, FiChevronDown } from "react-icons/fi";
import { Colors, NEWS_CATEGORIES } from "../../utils/Data";

const NewsFormModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    title: "",
    category: NEWS_CATEGORIES[0],
    content: "",
    author: "",
    date: "",
    media: null,
  });

  // State to track validation errors
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "media" && files) {
      setFormData({ ...formData, media: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }

    // Clear the error for the field being changed
    if (errors[name]) {
      setErrors((prevErrors) => ({ ...prevErrors, [name]: "" }));
    }
  };

  // New validation logic
  const validate = () => {
    let newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = "Article Title is required.";
    }
    if (!formData.content.trim()) {
      newErrors.content = "News Content is required.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0; // Returns true if no errors
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      // If validation fails, stop the submission
      console.error("Please fill in the required fields.");
      return;
    }

    const dataToSend = {
      ...formData,
      category:
        formData.category === NEWS_CATEGORIES[0] ? null : formData.category,
    };

    onSubmit(dataToSend);

    // Reset form data and errors upon successful submission
    setFormData({
      title: "",
      category: NEWS_CATEGORIES[0],
      content: "",
      author: "",
      date: "",
      media: null,
    });
    setErrors({}); // Clear errors

    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Submit New Article">
      <p className="text-gray-600 mb-4 sm:mb-6 text-xs sm:text-sm">
        Fill in the details for a new news article to be published.
      </p>

      <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
        {/* TOP SECTION: Two-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
          {/* Title Field */}
          <div>
            <label
              htmlFor="title"
              className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5 sm:mb-2"
            >
              Article Title <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="title"
              name="title"
              placeholder="e.g., Economic Report Findings"
              value={formData.title}
              onChange={handleChange}
              // The 'required' attribute is kept for screen readers/fallback,
              // but the JS validation handles the error display.
              // We remove 'required' to prevent the browser's default validation message
              // from interfering with our custom one.
              // required 
              className={`w-full border rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-1 transition duration-150 shadow-sm 
                ${errors.title ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`}
            />
            {errors.title && (
              <p className="text-red-500 text-xs sm:text-sm mt-1.5">
                {errors.title}
              </p>
            )}
          </div>

          {/* Category Field */}
          <div>
            <label
              htmlFor="category"
              className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5 sm:mb-2"
            >
              Category (Optional)
            </label>
            <div className="relative">
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base appearance-none focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 bg-white cursor-pointer transition duration-150 shadow-sm"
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
              <FiChevronDown className="w-4 h-4 absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Content Field */}
        <div>
          <label
            htmlFor="content"
            className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5 sm:mb-2"
          >
            News Content/Description <span className="text-red-500">*</span>
          </label>
          <textarea
            id="content"
            name="content"
            placeholder="Write your detailed news article here..."
            value={formData.content}
            onChange={handleChange}
            rows={4}
            // required 
            className={`w-full border rounded-lg px-3 sm:px-4 py-2.5 sm:py-3 text-sm sm:text-base focus:outline-none focus:ring-1 transition duration-150 resize-y shadow-sm 
              ${errors.content ? 'border-red-500 focus:border-red-500 focus:ring-red-500' : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500'}`}
          />
          {errors.content && (
            <p className="text-red-500 text-xs sm:text-sm mt-1.5">
              {errors.content}
            </p>
          )}
        </div>

        {/* Media Upload */}
        <div>
          <label className="block text-xs sm:text-sm font-semibold text-gray-800 mb-1.5 sm:mb-2">
            Media (Images/Videos)
          </label>
          <div className="w-full border-2 border-dashed border-gray-300 rounded-lg p-4 sm:p-6 flex flex-col items-center justify-center cursor-pointer hover:border-blue-500 transition duration-150 bg-gray-50">
            <input
              type="file"
              name="media"
              onChange={handleChange}
              className="hidden"
              id="media-upload"
              accept="image/*,video/*"
            />
            <label
              htmlFor="media-upload"
              className="flex flex-col items-center text-gray-500 cursor-pointer text-xs sm:text-sm"
            >
              <FiUpload className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400 mb-2" />
              <span className="font-medium text-gray-700 text-center">
                Click to upload media or drag and drop
              </span>
              {formData.media && (
                <span className="text-xs text-blue-600 mt-1 font-semibold truncate max-w-[200px]">
                  {formData.media.name}
                </span>
              )}
            </label>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-end pt-3 sm:pt-4 space-y-3 sm:space-y-0 sm:space-x-3 border-t border-gray-100 mt-4 sm:mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 text-sm sm:text-base border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-100 transition duration-150 shadow-sm"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="px-5 py-2 text-sm sm:text-base text-white font-bold rounded-lg shadow-lg transition duration-150 hover:bg-blue-600 transform hover:scale-[1.02]"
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