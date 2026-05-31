import React from "react";

const Tile = () => {
  return (
    <div
      className="
        w-75
        h-25
        flex
        flex-col
        items-center
        justify-center
        rounded-lg
        bg-green-100
        text-black
        border
        border-transparent
        hover:border-blue-500
        transition-all
        duration-200
        cursor-pointer
      "
    >
      <h1 className="text-lg font-semibold">Codefacts</h1>
      <p className="text-sm text-black">Globally Recognized Company</p>
    </div>
  );
};

export default Tile;
