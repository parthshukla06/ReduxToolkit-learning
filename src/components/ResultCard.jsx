import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addCollection } from "../Redux/feature/collectionSlice";

const ResultCard = ({ item }) => {
  const dispatch = useDispatch();
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedItems =
      JSON.parse(localStorage.getItem("collection")) || [];
    const exists = savedItems.find((i) => i.id === item.id);
    if (exists) setSaved(true);
  }, [item.id]);

  const handleSave = (e) => {
    e.preventDefault();

    dispatch(addCollection(item));
    setSaved(true);
  };

  return (
    <div className="relative group overflow-hidden rounded-2xl bg-gray-800 shadow-lg hover:scale-105 transition duration-300">
      <a href={item.src} target="_blank" rel="noopener noreferrer">
        <div className="h-72 w-full overflow-hidden">
          {item.type === "video" ? (
            <video
              src={item.src}
              autoPlay
              loop
              muted
              className="h-full w-full object-cover"
            />
          ) : (
            <img
              src={item.src}
              alt=""
              className="h-full w-full object-cover"
            />
          )}
        </div>

        <div className="absolute bottom-0 w-full bg-gradient-to-t from-black/80 to-transparent p-3">
          <p className="text-sm font-semibold truncate">
            {item.title || "Untitled"}
          </p>
        </div>

        {!saved && (
          <button
            onClick={handleSave}
            className="absolute top-3 right-3 bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded-full text-xs"
          >
            Save
          </button>
        )}
      </a>
    </div>
  );
};

export default ResultCard;