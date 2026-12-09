import { useRef, useState } from 'react';
import SearchBar from './components/SearchBar';
import Definition from './components/Definition';
import { type WordEntry } from './components/WordDialog';

function App() {
  const [results, setResults] = useState<WordEntry[]>([]);
  const [searchedWord, setSearchedWord] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const searchId = useRef(0);

  async function handleSearch(word: string) {
    const id = ++searchId.current;
    setSearchedWord(word);
    setLoading(true);
    setError('');
    setResults([]);

    try {
      const suggestionsResponse = await fetch(
        `http://localhost:8080/suggest?prefix=${encodeURIComponent(word)}`
      );
      if (!suggestionsResponse.ok) throw new Error('Suggestions unavailable');
      const suggestions: string[] = await suggestionsResponse.json();
      const words = [...new Set([word, ...suggestions.slice(0, 8)])];
      const entries = await Promise.all(words.map(async (match) => {
        const response = await fetch(
          `http://localhost:8080/search?word=${encodeURIComponent(match)}`
        );
        if (!response.ok) throw new Error('Lookup failed');
        return await response.json() as WordEntry;
      }));
      if (id === searchId.current) setResults(entries.filter((entry) => entry.found).slice(0, 8));
    } catch {
      if (id === searchId.current) setError('Could not reach the Java server on port 8080.');
    } finally {
      if (id === searchId.current) setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F6F1] text-[#161615]">
      <header className="border-b border-[#E4E0D8]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-8">
          <div className="flex items-baseline gap-4">
            <span className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Lexicon</span>
            <span className="hidden text-[10px] font-semibold tracking-[0.14em] text-[#8C887F] sm:inline">DICTIONARY / DSA-3</span>
          </div>
          <span className="font-mono text-[10px] tracking-[0.08em] text-[#8C887F]">CASE STUDY NO. 34</span>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-5 pb-16 pt-10 sm:px-8 sm:pt-14">
        <div className="mb-8 border-b border-[#E4E0D8] pb-7">
          <p className="text-[10px] font-semibold tracking-[0.14em] text-[#8C887F]">REFERENCE / 01</p>
          <h1 className="mt-3 font-serif text-4xl font-medium tracking-tight sm:text-5xl">Dictionary workbench</h1>
          <p className="mt-3 max-w-xl text-sm leading-6 text-[#5C5A55]">
            Search the dictionary to look up a word and read its definition.
          </p>
        </div>

        <div className="grid items-start gap-6 lg:grid-cols-12">
          <section className="space-y-5 lg:col-span-8" aria-label="Dictionary search">
            <div>
              <label htmlFor="dictionary-search" className="mb-2 block text-[10px] font-semibold tracking-[0.12em] text-[#5C5A55]">
                SEARCH THE DICTIONARY
              </label>
              <SearchBar onSearch={handleSearch} />
            </div>

            <div className="rounded border border-[#E4E0D8] bg-white p-6 sm:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-[#E4E0D8] pb-4">
                <span className="text-[10px] font-semibold tracking-[0.12em] text-[#8C887F]">THE REFERENCE DESK</span>
                <span className="font-mono text-[10px] text-[#8C887F]">DICTIONARY / 01</span>
              </div>
              <div className="py-8 sm:py-12" aria-live="polite">
                {loading ? (
                  <p className="text-sm text-[#5C5A55]">Looking up matching words…</p>
                ) : error ? (
                  <p className="text-sm text-[#A62626]">{error}</p>
                ) : results.length > 0 ? (
                  <div className="space-y-8">
                    {results.map((entry) => (
                      <article key={entry.word} className="border-b border-[#E4E0D8] pb-8 last:border-b-0 last:pb-0">
                        <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">{entry.word}</h2>
                        <Definition meaning={entry.meaning} />
                      </article>
                    ))}
                  </div>
                ) : searchedWord ? (
                  <p className="text-sm text-[#5C5A55]">No words found starting with “{searchedWord}”.</p>
                ) : (
                  <>
                    <h2 className="font-serif text-3xl font-medium tracking-tight sm:text-4xl">Every word has a place.</h2>
                    <p className="mt-3 max-w-md text-sm leading-7 text-[#5C5A55]">
                      Enter a word above to find matching entries and their meanings.
                    </p>
                  </>
                )}
              </div>
              <div className="border-t border-[#E4E0D8] pt-4 font-mono text-[11px] text-[#8C887F]">
                PREFIX LOOKUP <span className="mx-2 text-[#E4E0D8]">/</span> TRIE DICTIONARY
              </div>
            </div>
          </section>

          <aside className="space-y-5 lg:col-span-4">
            <section className="rounded border border-[#E4E0D8] bg-white p-5">
              <div className="border-b border-[#E4E0D8] pb-3">
                <h2 className="text-sm font-semibold">About this workbench</h2>
              </div>
              <p className="pt-4 text-sm leading-6 text-[#5C5A55]">
                A dictionary reference powered by a Trie. Search for a headword to view its meaning.
              </p>
            </section>
            <section className="border-t border-[#E4E0D8] pt-4">
              <p className="text-[10px] font-semibold tracking-[0.12em] text-[#8C887F]">HOW TO SEARCH</p>
              <p className="mt-3 text-sm leading-6 text-[#5C5A55]">Type a word and press Enter or select Search.</p>
            </section>
          </aside>
        </div>
      </main>

      <footer className="mx-auto flex max-w-7xl flex-wrap justify-between gap-3 border-t border-[#E4E0D8] px-5 py-6 text-[10px] tracking-[0.1em] text-[#8C887F] sm:px-8">
        <span>LEXICON / DICTIONARY WORKBENCH</span>
        <span>CASE STUDY 34 · TRIE DATA STRUCTURE</span>
      </footer>

    </div>
  );
}

export default App;
