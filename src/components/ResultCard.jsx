import React, { useState, useEffect } from "react";

const ResultCard = ({ item }) => {
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedItems = JSON.parse(localStorage.getItem("savedMedia")) || [];
    const exists = savedItems.find((i) => i.id === item.id);
    if (exists) setSaved(true);
  }, [item.id]);

  const handleSave = (e) => {
    e.preventDefault();
    e.stopPropagation();

    let savedItems = JSON.parse(localStorage.getItem("savedMedia")) || [];

    if (saved) {
      savedItems = savedItems.filter((i) => i.id !== item.id);
      setSaved(false);
    } else {
      savedItems.push(item);
      setSaved(true);
    }

    localStorage.setItem("savedMedia", JSON.stringify(savedItems));
  };

  return (
    <a
      href={item.src}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative overflow-hidden rounded-2xl 
                 bg-gray-800/40 backdrop-blur-md 
                 border border-white/10
                 shadow-xl hover:shadow-blue-500/30
                 transition-all duration-500 
                 hover:-translate-y-2 hover:scale-[1.02]"
    >

      {/* Media */}
      <div className="h-80 w-full overflow-hidden">
        {item.type === "photos" && (
          <img
            src={item.src}
            alt=""
            className="h-full w-full object-cover 
                       transition-transform duration-700 
                       group-hover:scale-110"
          />
        )}

        {item.type === "video" && (
          <video
            autoPlay
            loop
            muted
            src={item.src}
            className="h-full w-full object-cover 
                       transition-transform duration-700 
                       group-hover:scale-110"
          />
        )}

        {item.type === "gif" && (
          <img
            src={item.src}
            alt=""
            className="h-full w-full object-cover 
                       transition-transform duration-700 
                       group-hover:scale-110"
          />
        )}
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t 
                      from-black/80 via-black/20 to-transparent 
                      opacity-80 group-hover:opacity-100 
                      transition duration-500"></div>

      {/* Title */}
      <div className="absolute bottom-4 left-4 right-4 text-white">
        <p className="text-sm font-semibold truncate">
          {item.title}
        </p>
      </div>

      {/* Save Button */}
      <button
        onClick={handleSave}
        className={`absolute top-4 right-4 px-4 py-1.5 text-xs font-semibold 
        rounded-full backdrop-blur-md transition-all duration-300
        ${saved
          ? "bg-green-500 text-white shadow-md"
          : "bg-blue-600 hover:bg-blue-700 text-white"}
        hover:scale-110`}
      >
        {saved ? "Saved ✓" : "Save"}
      </button>

    </a>
  );
};

export default ResultCard;