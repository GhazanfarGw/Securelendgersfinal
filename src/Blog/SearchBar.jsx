import { Search } from "lucide-react";

const SearchBar = ({ setSearch }) => (
  <label className="relative block">
    <span className="sr-only">Search articles</span>
    <Search size={18} className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-400" aria-hidden="true" />
    <input
      type="search"
      placeholder="Search articles"
      className="w-full rounded-xl border-0 bg-white py-3.5 pl-11 pr-4 text-ink-900 ring-1 ring-ink-200 placeholder:text-ink-400 focus:outline-none focus:ring-2 focus:ring-brand-500"
      onChange={(e) => setSearch(e.target.value)}
    />
  </label>
);

export default SearchBar;
