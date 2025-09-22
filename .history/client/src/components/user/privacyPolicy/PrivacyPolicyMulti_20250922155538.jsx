import React from "react";
import { Colors } from "../../../utils/Data";

const PrivacyPolicyMulti = () => {
  return (
    <div className="bg-white py-6 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto ">
        {/* Section: Cookie Policy */}
        <div className="mb-8">
          <h2
            className="text-3xl font-bold mb-6"
            style={{ color: Colors.primary }}
          >
            Cookie Policy
          </h2>
          <p className="text-gray-700 leading-relaxed">
            InvestInKenya.co.ke uses cookies and similar tracking technologies
            to track activity on our website and hold certain information.
            Cookies are files with a small amount of data which may include an
            anonymous unique identifier. You can instruct your browser to refuse
            all cookies or to indicate when a cookie is being sent. However, if
            you do not accept cookies, you may not be able to use some portions
            of our service.
          </p>
        </div>

        {/* Section: Third-Party Links */}
        <div className="mb-8">
          <h2
            className="text-3xl font-bold mb-6"
            style={{ color: Colors.primary }}
          >
            Third-Party Links
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Our website may contain links to other sites that are not operated
            by us. If you click on a third-party link, you will be directed to
            that third party's site. We strongly advise you to review the
            Privacy Policy of every site you visit. We have no control over and
            assume no responsibility for the content, privacy policies, or
            practices of any third-party sites or services.
          </p>
        </div>

        {/* Section: Security of Your Data */}
        <div className="mb-8">
          <h2
            className="text-3xl font-bold mb-6"
            style={{ color: Colors.primary }}
          >
            Security of Your Data
          </h2>
          <p className="text-gray-700 leading-relaxed">
            The security of your data is important to us, but remember that no
            method of transmission over the Internet or method of electronic
            storage is 100% secure. While we strive to use commercially
            acceptable means to protect your Personal Data, we cannot guarantee
            its absolute security. We implement various security measures to
            maintain the safety of your personal information when you enter,
            submit, or access your personal information.
          </p>
        </div>

        {/* Section: Children's Privacy */}
        <div className="mb-8">
          <h2
            className="text-3xl font-bold mb-6"
            style={{ color: Colors.primary }}
          >
            Children's Privacy
          </h2>
          <p className="text-gray-700 leading-relaxed">
            Our Service does not address anyone under the age of 18
            ("Children"). We do not knowingly collect personally identifiable
            information from anyone under the age of 18. If you are a parent or
            guardian and you are aware that your Children has provided us with
            Personal Data, please contact us. If we become aware that we have
            collected Personal Data from children without verification of
            parental consent, we take steps to remove that information from our
            servers.
          </p>
        </div>

        {/* Section: Changes to This Privacy Policy */}
        <div className="mb-8">
          <h2
            className="text-3xl font-bold mb-6"
            style={{ color: Colors.primary }}
          >
            Changes to This Privacy Policy
          </h2>
          <p className="text-gray-700 leading-relaxed">
            We may update our Privacy Policy from time to time. We will notify
            you of any changes by posting the new Privacy Policy on this page.
            We will let you know via email and/or a prominent notice on our
            Service, prior to the change becoming effective and update the
            "effective date" at the top of this Privacy Policy. You are advised
            to review this Privacy Policy periodically for any changes. Changes
            to this Privacy Policy are effective when they are posted on this
            page.
          </p>
        </div>

        {/* Section: Contact Us */}
        <div className="mb-0">
          <h2
            className="text-3xl font-bold mb-6"
            style={{ color: Colors.primary }}
          >
            Contact Us
          </h2>
          <p className="text-gray-700 leading-relaxed">
            If you have any questions about this Privacy Policy, please contact
            us:
          </p>
          <ul className="list-none space-y-2 mt-4">
            <li className="flex items-center">
              <div
                className="w-4 h-4 rounded-full mr-2"
                style={{ backgroundColor: Colors.primary }}
              ></div>
              <p className="text-gray-700">
                By email: info@investinkenya.co.ke
              </p>
            </li>
            <li className="flex items-center">
              <div
                className="w-4 h-4 rounded-full mr-2"
                style={{ backgroundColor: Colors.primary }}
              ></div>
              <p className="text-gray-700">
                By visiting this page on our website:
                investInKenya.co.ke/contact
              </p>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicyMulti;
