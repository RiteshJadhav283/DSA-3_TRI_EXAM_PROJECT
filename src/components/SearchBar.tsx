import { useState, type FormEvent } from 'react';

interface SearchBarProps {
  onSearch: (word: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState<string>('');

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    const cleaned = query.trim().toLowerCase();
    if (!cleaned) return;
    onSearch(cleaned);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center rounded border border-[#D8D3C8] bg-white focus-within:border-[#161615]"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search a word..."
        className="flex-1 bg-transparent px-4 py-3 text-sm text-[#161615] outline-none placeholder:text-[#8C887F]"
      />
      <button
        type="submit"
        className="m-1.5 cursor-pointer rounded bg-[#161615] px-5 py-2 text-sm font-medium text-white hover:bg-[#2C2C2A]"
      >
        Search
      </button>
    </form>
  );
}

export default SearchBar;