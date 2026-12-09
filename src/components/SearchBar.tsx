import { useEffect, useState, type FormEvent, type KeyboardEvent } from 'react';

interface SearchBarProps {
  onSearch: (word: string) => void;
}

function SearchBar({ onSearch }: SearchBarProps) {
  const [query, setQuery] = useState<string>('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [selected, setSelected] = useState<number>(-1);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    const prefix = query.trim().toLowerCase();
    if (!isOpen || !/^[a-z]+$/.test(prefix)) return;

    const controller = new AbortController();
    const timer = setTimeout(async () => {
      try {
        const response = await fetch(
          `http://localhost:8080/suggest?prefix=${encodeURIComponent(prefix)}`,
          { signal: controller.signal }
        );
        if (!response.ok) throw new Error('Suggestions unavailable');
        const data: string[] = await response.json();
        if (!controller.signal.aborted) setSuggestions(data.slice(0, 8));
      } catch {
        if (!controller.signal.aborted) setSuggestions([]);
      }
    }, 80);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [query, isOpen]);

  function selectWord(word: string) {
    const cleaned = word.trim().toLowerCase();
    if (!cleaned) return;
    setQuery(cleaned);
    setSuggestions([]);
    setSelected(-1);
    setIsOpen(false);
    onSearch(cleaned);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    selectWord(isOpen && selected >= 0 ? suggestions[selected] : query);
  }

  function handleKeyDown(e: KeyboardEvent<HTMLInputElement>) {
    if (e.key === 'ArrowDown' && isOpen && suggestions.length > 0) {
      e.preventDefault();
      setSelected((current) => (current + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp' && isOpen && suggestions.length > 0) {
      e.preventDefault();
      setSelected((current) => current <= 0 ? suggestions.length - 1 : current - 1);
    } else if (e.key === 'Escape') {
      setIsOpen(false);
      setSuggestions([]);
      setSelected(-1);
    }
  }

  return (
    <div className="relative">
      <form
        onSubmit={handleSubmit}
        className="flex items-center rounded border border-[#E4E0D8] bg-white p-1 focus-within:border-[#161615]"
      >
        <input
          id="dictionary-search"
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setSuggestions([]);
            setSelected(-1);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          onBlur={() => setIsOpen(false)}
          onKeyDown={handleKeyDown}
          placeholder="Enter a word..."
          autoComplete="off"
          role="combobox"
          aria-expanded={isOpen && suggestions.length > 0}
          aria-controls="search-suggestions"
          aria-activedescendant={isOpen && selected >= 0 ? `suggestion-${selected}` : undefined}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-sm text-[#161615] outline-none placeholder:text-[#8C887F]"
        />
        <button
          type="submit"
          className="cursor-pointer rounded bg-[#161615] px-5 py-3 text-sm font-medium text-white hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161615]"
        >
          Search <span aria-hidden="true" className="ml-3">↗</span>
        </button>
      </form>
      {isOpen && suggestions.length > 0 && (
        <ul id="search-suggestions" role="listbox" className="absolute z-10 mt-1 w-full rounded border border-[#E4E0D8] bg-white">
          {suggestions.map((word, index) => (
            <li key={word} id={`suggestion-${index}`} role="option" aria-selected={selected === index}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => selectWord(word)}
                className={`w-full cursor-pointer border-b border-[#E4E0D8] px-4 py-3 text-left text-sm last:border-b-0 hover:bg-[#F8F6F1] ${selected === index ? 'bg-[#F8F6F1]' : ''}`}
              >
                <span className="font-semibold text-[#A62626]">{word.slice(0, query.trim().length)}</span>{word.slice(query.trim().length)}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default SearchBar;
