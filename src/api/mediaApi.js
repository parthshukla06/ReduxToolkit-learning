import axios from "axios";

const UNSPLASH_ACCESS_KEY = import.meta.env.VITE_UNSPLASH_KEY;
const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_KEY;
const GIPHY_API_KEY = import.meta.env.VITE_GIPHY_KEY;

// 🔍 Debug line (safe here)
console.log("PEXELS KEY BEING USED:", PEXELS_API_KEY);

export async function fetchPhotos(query, page = 1, perPage = 10) {
  const res = await axios.get("https://api.unsplash.com/search/photos", {
    params: { query, page, per_page: perPage },
    headers: {
      Authorization: `Client-ID ${UNSPLASH_ACCESS_KEY}`,
    },
  });

  return res.data.results;
}

export async function fetchVideos(query, page = 1, perPage = 10) {
  const res = await axios.get("https://api.pexels.com/videos/search", {
    params: { query, page, per_page: perPage },
    headers: {
      Authorization: PEXELS_API_KEY,
    },
  });

  return res.data.videos;
}

export async function fetchGifs(query, limit = 10) {
  const res = await axios.get("https://api.giphy.com/v1/gifs/search", {
    params: {
      api_key: GIPHY_API_KEY,
      q: query,
      limit,
    },
  });

  return res.data.data;
}