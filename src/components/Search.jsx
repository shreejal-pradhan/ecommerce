import { FaSearch } from "react-icons/fa";

const Search = () => {
  return (
    <div
      className="flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 text-base text-slate-700 shadow-inner"
    >
      <FaSearch className="text-slate-400" />

      <input
        className="w-full bg-transparent py-2 outline-none placeholder:text-slate-400"
        type="text"
        placeholder="Search products"
      />
    </div>
  );
};

export default Search;
