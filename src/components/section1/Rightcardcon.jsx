import React from 'react';
import { ArrowRight } from 'lucide-react';

const Rightcardcon = ({ tag, intro, number, color }) => {
  return (
    <div className="absolute inset-0 p-6 flex flex-col justify-between bg-gradient-to-t from-black/60 to-transparent text-white">
      
      {/* Number Circle */}
      <h1 className="rounded-full bg-white text-black flex items-center justify-center text-2xl font-bold h-12 w-12 shadow-lg">
        {number}
      </h1>

      {/* Content */}
      <div className="flex flex-col gap-4">
        <p className="text-lg leading-snug">{intro}</p>

        {/* Buttons */}
        <div className="flex gap-4">
          <button
            style={{ backgroundColor: color }}
            className="flex-1 flex items-center justify-center gap-2 transition text-white font-semibold px-6 py-3 rounded-full shadow-md"
          >
            {tag}
          </button>

          <button className="flex items-center justify-center bg-white hover:bg-gray-200 transition px-4 py-3 rounded-full shadow-md">
            <ArrowRight size={20} color="black" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Rightcardcon;
