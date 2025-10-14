import React from "react";
import { useNavigate } from "react-router-dom";
import { Colors, kenyaEmbedUrl, supportOptionsData } from "../../utils/Data";
import { MdHeadset, MdFlashOn } from "react-icons/md";
import { BsBook } from "react-icons/bs";

const iconMap = {
  MdFlashOn: <MdFlashOn className="text-white w-6 h-6" />,
  MdHeadset: <MdHeadset className="text-white w-6 h-6" />,
  BsBook: <BsBook className="text-white w-6 h-6" />,
};

const SupportPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${Colors.primary} 0%, ${Colors.primary} 100%)`,
              }}
            >
              Need Help? We're Here.
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Get quick, reliable assistance whether you are exploring Kenyan
            counties, accessing data, or facing an issue.
          </p>
        </div>

        {/* Support Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
          {supportOptionsData.map((option, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition duration-300 transform hover:scale-[1.02] border border-gray-100"
            >
              <div
                className="p-3 rounded-xl inline-flex mb-4"
                style={{ backgroundColor: Colors.primary }}
              >
                {iconMap[option.icon]}
              </div>
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {option.title}
              </h2>
              <p className="text-gray-600 mb-4 h-16">{option.description}</p>
              <button
                onClick={() =>
                  option.route.startsWith("/")
                    ? navigate(option.route)
                    : (window.location.href = option.route)
                }
                className="mt-4 text-sm font-medium transition duration-150"
                style={{ color: Colors.primary }}
              >
                {option.linkText} &rarr;
              </button>
            </div>
          ))}
        </div>

        {/* Map Section */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">
            Our Base of Operations: Kenya
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            We are proud to be centered in Nairobi, supporting all 47 counties
            of Kenya.
          </p>
        </div>
        <div className="mt-8 shadow-2xl rounded-2xl overflow-hidden border-8 border-white transform transition duration-300 hover:scale-[1.005]">
          <iframe
            title="Map of Kenya"
            src={kenyaEmbedUrl}
            className="w-full h-[50vh] min-h-[400px] border-0"
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default SupportPage;
