import React from "react";
import { Colors } from "../../utils/Data";

const Disclaimer = () => {
  return (
    <div className="min-h-screen bg-gray-50 font-inter">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight mb-4">
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: `linear-gradient(90deg, ${Colors.primary} 0%, ${Colors.dark} 100%)`,
              }}
            >
              Disclaimer
            </span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Please read the following disclaimer carefully before using our
            website or services.
          </p>
        </div>

        {/* Disclaimer Content */}
        <div className="space-y-8 text-gray-700">
          <section className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              General Information
            </h2>
            <p>
              The information provided on this website is for general
              informational purposes only. All information is provided in good
              faith; however, we make no representation or warranty of any kind
              regarding the accuracy, adequacy, validity, reliability, or
              completeness of any information.
            </p>
          </section>

          <section className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              No Professional Advice
            </h2>
            <p>
              The content on this website does not constitute professional
              advice. Users should not rely on the content as a substitute for
              professional consultation.
            </p>
          </section>

          <section className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Limitation of Liability
            </h2>
            <p>
              We shall not be liable for any damages or losses arising from the
              use or inability to use this website, including direct, indirect,
              incidental, punitive, or consequential damages.
            </p>
          </section>

          <section className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              External Links
            </h2>
            <p>
              This website may contain links to external websites. We do not
              control or take responsibility for the content, privacy policies,
              or practices of these external sites.
            </p>
          </section>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-xl text-gray-600 mb-6">
            If you have questions about our disclaimer or terms, feel free to
            contact our team.
          </p>
          <a
            href="/contact-us"
            className="inline-block px-8 py-3 text-white font-bold rounded-full shadow-lg transition duration-300 transform hover:scale-105"
            style={{
              backgroundImage: `linear-gradient(45deg, ${Colors.primary} 0%, ${Colors.dark} 100%)`,
            }}
          >
            Contact Us
          </a>
        </div>
      </div>
    </div>
  );
};

export default Disclaimer;
