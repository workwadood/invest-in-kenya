import React from "react";
import { Colors, usefulLinks } from "../../utils/Data";

const UsefulLinksPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${Colors.primary} 0%, ${Colors.dark} 100%)`,
              }}
            >
              Useful Links
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Quick access to resources, guides, and external references to help
            you navigate our platform.
          </p>
        </div>

        {/* Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {usefulLinks.map((link, index) => (
            <a
              key={index}
              href={link.url}
              target={link.url.startsWith("http") ? "_blank" : "_self"}
              rel="noopener noreferrer"
              className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl hover:scale-[1.02] transition transform flex flex-col justify-between"
            >
              <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                {link.title}
              </h2>
              <p className="text-gray-600">{link.description}</p>
              <span
                className="mt-4 font-medium text-sm"
                style={{ color: Colors.primary }}
              >
                Go &rarr;
              </span>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UsefulLinksPage;
