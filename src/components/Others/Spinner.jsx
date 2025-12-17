import React from "react";

const Spinner = () => {
  return (
    <div class="flex justify-center h-screen py-[10%]">
      <div class="animate-spin rounded-full h-12 w-12 border-t-4 !border-[var(--primaryBlue)]"></div>
    </div>
  );
};

export default Spinner;
