import React from 'react';
import { FaShieldAlt, FaEye, FaLock, FaUserSecret, FaDatabase, FaCookieBite, FaHandshake, FaExclamationTriangle } from 'react-icons/fa';

const Privacy = () => {
  const sections = [
    {
      title: "Information We Collect",
      content: "We collect information you provide directly to us, such as when you create an account, make a booking, or contact our support team. This includes your name, email address, phone number, travel preferences, and payment information. We also collect information about your use of our services, including your IP address, browser type, and pages visited."
    },
    {
      title: "How We Use Your Information",
      content: "We use the information we collect to provide, maintain, and improve our services, process your bookings, communicate with you about your account and bookings, send you marketing communications (with your consent), and ensure the security of our platform. We may also use your information for analytics and research purposes."
    },
    {
      title: "Information Sharing and Disclosure",
      content: "We do not sell, trade, or otherwise transfer your personal information to third parties without your consent, except as described in this policy. We may share your information with railway authorities for ticket processing, payment processors for transactions, and service providers who assist us in operating our platform."
    },
    {
      title: "Data Security",
      content: "We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes encryption of sensitive data, regular security assessments, and access controls. However, no method of transmission over the internet is 100% secure."
    },
    {
      title: "Data Retention",
      content: "We retain your personal information for as long as necessary to provide our services, comply with legal obligations, resolve disputes, and enforce our agreements. Booking information is typically retained for 7 years for tax and legal purposes. You may request deletion of your account data, subject to legal requirements."
    },
    {
      title: "Your Rights and Choices",
      content: "You have the right to access, correct, or delete your personal information. You can also opt out of marketing communications, control cookie preferences, and request data portability. To exercise these rights, contact us through the methods provided in this policy."
    },
    {
      title: "Cookies and Tracking Technologies",
      content: "We use cookies and similar tracking technologies to enhance your experience, analyze usage patterns, and provide personalized content. You can control cookie settings through your browser preferences. Some features may not function properly if cookies are disabled."
    },
    {
      title: "Third-Party Services",
      content: "Our platform may contain links to third-party websites or integrate with third-party services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any personal information."
    },
    {
      title: "Children's Privacy",
      content: "Our services are not intended for children under 13 years of age. We do not knowingly collect personal information from children under 13. If you believe we have collected information from a child under 13, please contact us immediately."
    },
    {
      title: "International Data Transfers",
      content: "Your information may be transferred to and processed in countries other than your own. We ensure that such transfers comply with applicable data protection laws and implement appropriate safeguards to protect your information."
    },
    {
      title: "Changes to This Policy",
      content: "We may update this Privacy Policy from time to time to reflect changes in our practices or applicable laws. We will notify you of any material changes by posting the updated policy on our website and updating the 'Last Updated' date."
    },
    {
      title: "Contact Us",
      content: "If you have any questions about this Privacy Policy or our privacy practices, please contact us at privacy@railwaybooking.com or through our contact form. We will respond to your inquiry within 30 days."
    }
  ];

  const dataTypes = [
    {
      icon: FaUserSecret,
      title: "Personal Information",
      description: "Name, email, phone number, address",
      examples: ["Full name", "Email address", "Phone number", "Home address", "Date of birth"]
    },
    {
      icon: FaDatabase,
      title: "Booking Information",
      description: "Travel details and preferences",
      examples: ["Travel dates", "Destination", "Seat preferences", "Payment history", "Booking confirmations"]
    },
    {
      icon: FaEye,
      title: "Usage Information",
      description: "How you interact with our platform",
      examples: ["Pages visited", "Search queries", "Click patterns", "Device information", "IP address"]
    },
    {
      icon: FaCookieBite,
      title: "Technical Information",
      description: "Device and browser data",
      examples: ["Browser type", "Operating system", "Device ID", "Screen resolution", "Language settings"]
    }
  ];

  const yourRights = [
    {
      title: "Access Your Data",
      description: "Request a copy of all personal information we hold about you"
    },
    {
      title: "Correct Information",
      description: "Update or correct any inaccurate personal information"
    },
    {
      title: "Delete Your Data",
      description: "Request deletion of your personal information (subject to legal requirements)"
    },
    {
      title: "Data Portability",
      description: "Receive your data in a structured, machine-readable format"
    },
    {
      title: "Opt Out",
      description: "Unsubscribe from marketing communications and control cookie preferences"
    },
    {
      title: "Object to Processing",
      description: "Object to certain types of data processing where applicable"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center">
              <FaShieldAlt className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient font-display mb-4">
            Privacy Policy
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            How we collect, use, and protect your personal information
          </p>
          <div className="mt-6 text-sm text-neutral-500">
            Last updated: {new Date().toLocaleDateString('en-US', { 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </div>
        </div>

        {/* Data Types We Collect */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Types of Information We Collect
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {dataTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <div key={index} className="card-hover">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
                      <Icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-neutral-900">
                        {type.title}
                      </h3>
                      <p className="text-sm text-neutral-600">
                        {type.description}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {type.examples.map((example, exampleIndex) => (
                      <div key={exampleIndex} className="flex items-center">
                        <div className="w-2 h-2 bg-primary-400 rounded-full mr-3"></div>
                        <span className="text-sm text-neutral-700">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Your Rights */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Your Privacy Rights
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {yourRights.map((right, index) => (
              <div key={index} className="card-hover p-4">
                <h3 className="font-semibold text-neutral-900 mb-2">
                  {right.title}
                </h3>
                <p className="text-sm text-neutral-600">
                  {right.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Privacy Policy Sections */}
        <div className="space-y-8">
          {sections.map((section, index) => (
            <div key={index} className="card-hover">
              <h2 className="text-xl font-bold text-neutral-900 mb-4 flex items-center">
                <span className="w-8 h-8 bg-primary-100 rounded-lg flex items-center justify-center mr-3 text-primary-600 font-bold text-sm">
                  {index + 1}
                </span>
                {section.title}
              </h2>
              <p className="text-neutral-700 leading-relaxed">
                {section.content}
              </p>
            </div>
          ))}
        </div>

        {/* Security Measures */}
        <div className="card-gradient mt-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              How We Protect Your Data
            </h2>
            <p className="text-lg text-neutral-600">
              We implement industry-standard security measures to keep your information safe
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaLock className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Encryption</h3>
              <p className="text-neutral-600">
                All sensitive data is encrypted using SSL/TLS protocols
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-warning-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaShieldAlt className="h-8 w-8 text-warning-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Access Controls</h3>
              <p className="text-neutral-600">
                Strict access controls and authentication measures
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaHandshake className="h-8 w-8 text-accent-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">Regular Audits</h3>
              <p className="text-neutral-600">
                Regular security assessments and compliance checks
              </p>
            </div>
          </div>
        </div>

        {/* Contact Information */}
        <div className="mt-12">
          <div className="card-hover">
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">
                Questions About Privacy?
              </h2>
              <p className="text-neutral-600">
                Our privacy team is here to help you understand your rights
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <FaShieldAlt className="h-6 w-6 text-primary-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-1">Privacy Team</h3>
                <p className="text-sm text-neutral-600">privacy@railwaybooking.com</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <FaExclamationTriangle className="h-6 w-6 text-accent-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-1">Report Issues</h3>
                <p className="text-sm text-neutral-600">security@railwaybooking.com</p>
              </div>
              
              <div className="text-center">
                <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                  <FaHandshake className="h-6 w-6 text-success-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-1">Data Requests</h3>
                <p className="text-sm text-neutral-600">data@railwaybooking.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Links */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">Related Documents</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/terms" className="card-hover text-center p-6">
              <FaShieldAlt className="h-8 w-8 text-primary-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Terms of Service</h3>
              <p className="text-sm text-neutral-600">Our terms and conditions</p>
            </a>

            <a href="/cookies" className="card-hover text-center p-6">
              <FaCookieBite className="h-8 w-8 text-accent-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Cookie Policy</h3>
              <p className="text-sm text-neutral-600">How we use cookies</p>
            </a>

            <a href="/contact" className="card-hover text-center p-6">
              <FaHandshake className="h-8 w-8 text-success-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">Contact Us</h3>
              <p className="text-sm text-neutral-600">Get in touch with our team</p>
            </a>
          </div>
        </div>

        {/* Footer Note */}
        <div className="mt-12 text-center">
          <div className="card-hover p-6">
            <p className="text-neutral-600 mb-4">
              We are committed to protecting your privacy and ensuring the security of your personal information. This policy explains how we handle your data and your rights regarding your information.
            </p>
            <p className="text-sm text-neutral-500">
              By using our Railway Booking System, you agree to the collection and use of information in accordance with this Privacy Policy.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Privacy; 