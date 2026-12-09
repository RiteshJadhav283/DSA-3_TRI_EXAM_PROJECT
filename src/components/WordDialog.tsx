export interface WordEntry {
  word: string;
  meaning: string;
  found: boolean;
}

interface WordDialogProps {
  entry: WordEntry;
  onClose: () => void;
}

function WordDialog({ entry, onClose }: WordDialogProps) {
  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="entry-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded border border-[#E4E0D8] bg-white p-6 sm:p-8"
      >
        <div className="flex items-center justify-between border-b border-[#E4E0D8] pb-4">
          <span className="text-[10px] font-semibold tracking-[0.12em] text-[#8C887F]">DICTIONARY ENTRY</span>
          <button type="button" onClick={onClose} aria-label="Close" className="cursor-pointer text-xl text-[#5C5A55] hover:text-[#161615]">×</button>
        </div>

        <h2 id="entry-title" className="mt-6 font-serif text-4xl font-medium tracking-tight text-[#161615]">{entry.word}</h2>
        <p className="mt-2 font-mono text-[10px] tracking-[0.08em] text-[#8C887F]">{entry.found ? 'EXACT ENTRY' : 'NO EXACT ENTRY'}</p>
        <p className={`mt-6 whitespace-pre-wrap text-sm leading-7 ${entry.found ? 'text-[#161615]' : 'text-[#A62626]'}`}>
          {entry.meaning}
        </p>

        <div className="mt-8 flex justify-end border-t border-[#E4E0D8] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded border border-[#E4E0D8] bg-white px-4 py-2 text-xs font-medium text-[#161615] hover:bg-[#F8F6F1]"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default WordDialog;
