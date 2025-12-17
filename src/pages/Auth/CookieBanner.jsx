import React, { useState } from "react";
import {
  useAcceptCookiesMutation,
  useDeclineCookiesMutation,
} from "../../features/auth/authApiSlice";

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(
    !localStorage.getItem("cookieConsent")
  );
  const [acceptCookies] = useAcceptCookiesMutation();
  const [declineCookies] = useDeclineCookiesMutation();

  const handleAccept = async () => {
    const body = {};
    const userData = await acceptCookies(body).unwrap();
    localStorage.setItem("cookieConsent", "accepted");
    setIsVisible(false);
  };

  const handleDecline = async () => {
    const body = {};
    const userData = await declineCookies(body).unwrap();
    localStorage.setItem("cookieConsent", "declined");
    setIsVisible(false);
  };

  if (!isVisible) return null;
  return (
    <div className="fixed z-[100] bottom-0 left-0 right-0 bg-white p-4 shadow-md flex justify-between items-center">
      <p className="text-gray-700">
        We use cookies to enhance your experience.
      </p>
      <div>
        <button
          onClick={handleAccept}
          className="mr-2 px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-50"
        >
          Accept
        </button>
        <button
          onClick={handleDecline}
          className="px-4 py-2 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-300 focus:ring-opacity-50"
        >
          Decline
        </button>
      </div>
    </div>
  );
};

export default CookieBanner;
