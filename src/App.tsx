import { useState } from 'react';
import SearchBar from './components/SearchBar';
import WordDialog, { type WordEntry } from './components/WordDialog';

function App() {
  const [activeResult, setActiveResult] = useState<WordEntry | null>(null);

  async function handleSearch(word: string) {
    try {
      const response = await fetch(
        `http://localhost:8080/search?word=${encodeURIComponent(word)}`
      );
      const data: WordEntry = await response.json();
      setActiveResult(data);
    } catch {
      setActiveResult({
        word,
        meaning: 'Could not reach the Java server on port 8080.',
        found: false,
      });
    }
  }

  return (
    <div className="min-h-screen bg-[#F8F6F1] p-10 text-[#161615]">
      <div className="mx-auto max-w-2xl space-y-6">
        <h1 className="text-3xl font-semibold tracking-tight">LEXICON</h1>
        <SearchBar onSearch={handleSearch} />
      </div>

      {activeResult && (
        <WordDialog
          entry={activeResult}
          onClose={() => setActiveResult(null)}
        />
      )}
    </div>
  );
}

export default App;