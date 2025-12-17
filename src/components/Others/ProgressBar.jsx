import { useState } from "react";

function ProgressBar({ progress }) {
  const barStyle = `bg-violet`;

  return (
    <div className="w-full bg-gray rounded-full">
      <div
        className={`h-2 rounded-full ${barStyle}`}
        style={{ width: `${progress}%` }}
      ></div>
    </div>
  );
}

export default ProgressBar;
