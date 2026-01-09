import { useState } from "react";
import { FiSearch } from "react-icons/fi";

const SearchBar = ({ value }) => {
  const [query, setQuery] = useState("");
  return (
    <div className="flex items-center w-104 gap-2 border px-3 py-2 rounded-lg focus-within:border-blue-500">
      <FiSearch className="icon" />
      <input
        type="text"
        placeholder="Search"
        value={value}
        className="w-full border-none outline-none focus:outline-none focus:ring-0"
        onChange={(e) => setQuery(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
