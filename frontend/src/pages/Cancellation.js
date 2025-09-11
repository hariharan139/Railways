import React from "react";
import {
  FaTimes,
  FaClock,
  FaExclamationTriangle,
  FaCheckCircle,
  FaUserTimes,
  FaTrain,
  FaShieldAlt,
  FaPhone,
  FaEnvelope,
  FaCalendarAlt,
} from "react-icons/fa";

const Cancellation = () => {
  const cancellationRules = [
    {
      timeBeforeDeparture: "More than 48 hours",
      cancellationCharge: "₹60 per passenger",
      refundAmount: "Full fare minus ₹60",
      status: "Allowed",
      icon: FaCheckCircle,
      color: "success",
    },
    {
      timeBeforeDeparture: "24-48 hours",
      cancellationCharge: "25% of fare",
      refundAmount: "75% of fare",
      status: "Allowed",
      icon: FaCheckCircle,
      color: "success",
    },
    {
      timeBeforeDeparture: "4-24 hours",
      cancellationCharge: "50% of fare",
      refundAmount: "50% of fare",
      status: "Allowed",
      icon: FaExclamationTriangle,
      color: "warning",
    },
    {
      timeBeforeDeparture: "Less than 4 hours",
      cancellationCharge: "100% of fare",
      refundAmount: "No refund",
      status: "Not Allowed",
      icon: FaTimes,
      color: "danger",
    },
  ];

  const cancellationTypes = [
    {
      type: "Passenger Cancellation",
      description: "Cancellation initiated by the passenger",
      process: "Go to My Bookings → Select booking → Click Cancel",
      timeLimit: "Up to 4 hours before departure",
      icon: FaUserTimes,
    },
    {
      type: "Train Cancellation",
      description: "Cancellation by railway authorities",
      process: "Automatic refund processing",
      timeLimit: "No time limit",
      icon: FaTrain,
    },
    {
      type: "Technical Cancellation",
      description: "Cancellation due to technical issues",
      process: "Contact support for assistance",
      timeLimit: "Within 24 hours of booking",
      icon: FaShieldAlt,
    },
  ];

  const importantNotes = [
    "Partial cancellation is not allowed - all passengers on the same PNR must be cancelled together",
    "Convenience fee is non-refundable except in cases of train cancellation",
    "Cancellation charges are calculated based on the base fare only",
    "Refunds are processed to the original payment method",
    "Cancellation is not allowed for waitlisted tickets",
    "Senior citizen concessions are not applicable on cancellation charges",
  ];

  const cancellationSteps = [
    {
      step: 1,
      title: "Access My Bookings",
      description:
        "Log in to your account and navigate to the My Bookings section",
      icon: FaCalendarAlt,
    },
    {
      step: 2,
      title: "Select Booking",
      description: "Find the booking you want to cancel and click on it",
      icon: FaCheckCircle,
    },
    {
      step: 3,
      title: "Review Details",
      description: "Check the cancellation charges and refund amount",
      icon: FaExclamationTriangle,
    },
    {
      step: 4,
      title: "Confirm Cancellation",
      description: "Click the Cancel button and confirm your decision",
      icon: FaTimes,
    },
  ];

  const getColorClasses = (color) => {
    const colors = {
      success: "bg-success-100 text-success-600",
      warning: "bg-warning-100 text-warning-600",
      danger: "bg-danger-100 text-danger-600",
    };
    return colors[color] || "bg-neutral-100 text-neutral-600";
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 via-white to-primary-50/30 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-danger-500 to-danger-600 rounded-2xl flex items-center justify-center">
              <FaTimes className="h-8 w-8 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold text-gradient font-display mb-4">
            Cancellation Policy
          </h1>
          <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
            Understanding our cancellation terms and charges
          </p>
          <div className="mt-6 text-sm text-neutral-500">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </div>
        </div>
        <div className="card-gradient mb-12">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold text-neutral-900 mb-4">
              Cancellation Overview
            </h2>
            <p className="text-lg text-neutral-600">
              Cancellations are allowed up to 4 hours before departure with
              applicable charges
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-danger-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaClock className="h-8 w-8 text-danger-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Time Limit
              </h3>
              <p className="text-neutral-600">
                Cancel up to 4 hours before departure
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-warning-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaExclamationTriangle className="h-8 w-8 text-warning-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Charges Apply
              </h3>
              <p className="text-neutral-600">
                Cancellation charges based on time remaining
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 bg-success-100 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <FaCheckCircle className="h-8 w-8 text-success-600" />
              </div>
              <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                Easy Process
              </h3>
              <p className="text-neutral-600">
                Simple cancellation through My Bookings
              </p>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Cancellation Charges
          </h2>
          <div className="card-hover">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-neutral-200">
                    <th className="text-left py-4 px-6 font-semibold text-neutral-900">
                      Time Before Departure
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-neutral-900">
                      Cancellation Charge
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-neutral-900">
                      Refund Amount
                    </th>
                    <th className="text-left py-4 px-6 font-semibold text-neutral-900">
                      Status
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {cancellationRules.map((rule, index) => {
                    const Icon = rule.icon;
                    return (
                      <tr
                        key={index}
                        className="border-b border-neutral-100 hover:bg-neutral-50"
                      >
                        <td className="py-4 px-6 text-neutral-700">
                          {rule.timeBeforeDeparture}
                        </td>
                        <td className="py-4 px-6 text-neutral-700">
                          {rule.cancellationCharge}
                        </td>
                        <td className="py-4 px-6 text-neutral-700">
                          {rule.refundAmount}
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center">
                            <div
                              className={`w-8 h-8 rounded-lg flex items-center justify-center mr-2 ${getColorClasses(
                                rule.color
                              )}`}
                            >
                              <Icon className="h-4 w-4" />
                            </div>
                            <span className="text-neutral-700">
                              {rule.status}
                            </span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Types of Cancellation
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {cancellationTypes.map((type, index) => {
              const Icon = type.icon;
              return (
                <div key={index} className="card-hover">
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mr-4">
                      <Icon className="h-6 w-6 text-primary-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-neutral-900">
                      {type.type}
                    </h3>
                  </div>
                  <div className="space-y-3">
                    <p className="text-neutral-600 text-sm">
                      {type.description}
                    </p>
                    <div>
                      <span className="font-semibold text-neutral-700 text-sm">
                        Process:
                      </span>
                      <p className="text-neutral-600 text-sm">{type.process}</p>
                    </div>
                    <div>
                      <span className="font-semibold text-neutral-700 text-sm">
                        Time Limit:
                      </span>
                      <p className="text-neutral-600 text-sm">
                        {type.timeLimit}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            How to Cancel Your Booking
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {cancellationSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="card-hover text-center">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-primary-600 font-bold text-lg">
                      {step.step}
                    </span>
                  </div>
                  <h3 className="font-semibold text-neutral-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-neutral-600">{step.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="card-gradient mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Important Notes
          </h2>
          <div className="space-y-4">
            {importantNotes.map((note, index) => (
              <div key={index} className="flex items-start space-x-3">
                <FaExclamationTriangle className="h-5 w-5 text-warning-600 mt-1 flex-shrink-0" />
                <p className="text-neutral-700">{note}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Special Cases
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-hover">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mr-4">
                  <FaTrain className="h-6 w-6 text-success-600" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">
                  Train Cancellation
                </h3>
              </div>
              <p className="text-neutral-600 mb-3">
                If your train is cancelled by railway authorities, you are
                entitled to a full refund including convenience fee.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• No cancellation charges</li>
                <li>• Full refund including convenience fee</li>
                <li>• Automatic refund processing</li>
                <li>• Email and SMS notification</li>
              </ul>
            </div>

            <div className="card-hover">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-warning-100 rounded-xl flex items-center justify-center mr-4">
                  <FaExclamationTriangle className="h-6 w-6 text-warning-600" />
                </div>
                <h3 className="text-lg font-semibold text-neutral-900">
                  Technical Issues
                </h3>
              </div>
              <p className="text-neutral-600 mb-3">
                For technical issues during booking or payment, contact our
                support team for assistance.
              </p>
              <ul className="text-sm text-neutral-600 space-y-1">
                <li>• Contact support within 24 hours</li>
                <li>• Provide booking reference number</li>
                <li>• Full refund for failed bookings</li>
                <li>• Priority processing</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="card-hover">
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-neutral-900 mb-2">
              Need Help with Cancellation?
            </h2>
            <p className="text-neutral-600">
              Our support team is here to help you with any cancellation-related
              queries
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaPhone className="h-6 w-6 text-primary-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">
                Call Support
              </h3>
              <p className="text-sm text-neutral-600">1800-123-4567</p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-accent-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaEnvelope className="h-6 w-6 text-accent-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">
                Email Support
              </h3>
              <p className="text-sm text-neutral-600">
                cancellations@railwaybooking.com
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-success-100 rounded-xl flex items-center justify-center mx-auto mb-3">
                <FaShieldAlt className="h-6 w-6 text-success-600" />
              </div>
              <h3 className="font-semibold text-neutral-900 mb-1">Live Chat</h3>
              <p className="text-sm text-neutral-600">Available 24/7</p>
            </div>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-neutral-900 mb-6 text-center">
            Related Policies
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <a href="/refund" className="card-hover text-center p-6">
              <FaCheckCircle className="h-8 w-8 text-success-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">
                Refund Policy
              </h3>
              <p className="text-sm text-neutral-600">
                Our refund terms and conditions
              </p>
            </a>

            <a href="/terms" className="card-hover text-center p-6">
              <FaShieldAlt className="h-8 w-8 text-primary-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">
                Terms of Service
              </h3>
              <p className="text-sm text-neutral-600">
                Our terms and conditions
              </p>
            </a>

            <a href="/contact" className="card-hover text-center p-6">
              <FaEnvelope className="h-8 w-8 text-accent-500 mx-auto mb-3" />
              <h3 className="font-semibold text-neutral-900 mb-2">
                Contact Us
              </h3>
              <p className="text-sm text-neutral-600">
                Get in touch with our team
              </p>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cancellation;
