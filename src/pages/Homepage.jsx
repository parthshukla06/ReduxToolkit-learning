import SearchBar from "../components/SearchBar";
import Tabs from "../components/Tabs";
import ResultGrid from "../components/ResultGrid";
import { useSelector } from 'react-redux';

const Homepage = () => {
const { query } =useSelector((state) => state.search)    
  return (
  <div className="w-full">
    <SearchBar />

    {query !== "" && (
      <div className="w-full">
        <Tabs />
        <ResultGrid />
      </div>
    )}
  </div>
);
}

export default Homepage
