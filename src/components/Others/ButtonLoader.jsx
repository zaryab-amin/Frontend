import React from "react";

const ButtonLoader = () => {
  return (
    <svg
      className="animate-spin h-5 w-5 mr-3 text-white"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        className="opacity-20"
        cx="12"
        cy="12"
        r="10"
        stroke="#8b5cf6"
        strokeWidth="4"
      ></circle>
      <path
        className="opacity-90"
        fill="#a78bfa"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 016 12H2c0 
           3.042 1.135 5.824 3 7.938l1-2.647z"
      ></path>
    </svg>
  );
};

export default ButtonLoader;
