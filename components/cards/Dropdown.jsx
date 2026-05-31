import React from "react";

const Dropdown = ({ height = "300px", width = "600px", children }) => {
  return (
    <div
      className="
        absolute
        top-full
        text-black
        mt-2
        left-1/2
        -translate-x-1/2
        opacity-0
        invisible
        scale-95
        group-hover:opacity-100
        group-hover:visible
        group-hover:scale-100
        transition-all
        duration-200
        ease-out
        z-40
      "
    >
      <div
        className="bg-green-300 rounded-lg shadow-lg pl-12 pr-8 border-b-4 border-blue-500 text-black"
        style={{ height, width }}
      >
        {children}
      </div>
    </div>
  );
};

export default Dropdown;
