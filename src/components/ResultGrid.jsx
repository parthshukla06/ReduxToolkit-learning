import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import ResultCard from "./ResultCard";
import { setResult, setLoading, setError } from "../Redux/feature/searchSlice";
import { fetchPhotos, fetchVideos, fetchGifs } from "../api/mediaApi";

const ResultGrid = () => {
  const dispatch = useDispatch();

  const { query, activeTab, result, loading, error } =
    useSelector((state) => state.search)

  useEffect(() => {
    if (!query) return;

    const fetchData = async () => {
      try {
        dispatch(setLoading());
        let data = [];

        if (activeTab === "photos") {
          const res = await fetchPhotos(query);
          data = res.map((item) => ({
            id: item.id,
            src: item.urls.small,
            title: item.alt_description,
            type: "photos",
          }));
        }

        if (activeTab === "videos") {
          const res = await fetchVideos(query);
          data = res.map((item) => ({
            id: item.id,
            src: item.video_files[0].link,
            title: item.user.name,
            type: "video",
          }));
        }

        if (activeTab === "gifs") {
          const res = await fetchGifs(query);
          data = res.map((item) => ({
            id: item.id,
            src: item.images.original.url,
            title: item.title,
            type: "gif",
          }));
        }

        dispatch(setResult(data));
      } catch (err) {
        dispatch(setError("Something went wrong"));
      }
    };

    fetchData();
  }, [query, activeTab]);

  return (
  <div className="w-full min-h-screen bg-gray-950 px-4 sm:px-6 md:px-10 py-10">
    {loading && (
      <div className="text-center text-blue-400 text-xl animate-pulse">
        Loading amazing content...
      </div>
    )}

    {error && (
      <div className="text-center text-red-500 text-lg">
        {error}
      </div>
    )}

    <div className="grid w-full 
                    grid-cols-1 
                    sm:grid-cols-2 
                    md:grid-cols-3 
                    lg:grid-cols-4 
                    xl:grid-cols-5 
                    gap-6">
      {result.map((item) => (
        <ResultCard key={item.id} item={item} />
      ))}
    </div>
  </div>
);
};

export default ResultGrid;