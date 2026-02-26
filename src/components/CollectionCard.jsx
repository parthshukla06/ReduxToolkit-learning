import React from "react";
import { useDispatch } from "react-redux";
import { removeCollection } from "../Redux/feature/collectionSlice";

const CollectionCard = ({ item }) => {
  const dispatch = useDispatch();

  const removeFromCollection = (e) => {
    e.preventDefault();
    dispatch(removeCollection(item.id));
  };

  return (
    <div className="relative group overflow-hidden rounded-2xl bg-gray-800 shadow-lg hover:scale-105 transition duration-300">
      <a href={item.src} target="_blank" rel="noopener noreferrer">
        <div className="h-64 w-full overflow-hidden">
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

        <button
          onClick={removeFromCollection}
          className="absolute top-3 right-3 bg-red-500 hover:bg-red-600 px-3 py-1 rounded-full text-xs"
        >
          Remove
        </button>
      </a>
    </div>
  );
};

export default CollectionCard;