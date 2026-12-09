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
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded border border-[#E4E0D8] bg-white p-6">
            <div className="flex items-start justify-between border-b border-[#E4E0D8] pb-3">
                <h2 className="text-2xl font-semibold text-[#161615]">{entry.word}</h2>
            </div>

        <p className={`mt-4 text-sm leading-relaxed ${entry.found ? 'text-[#161615]' : 'text-[#A62626]'}`}>
          {entry.meaning}
        </p>

        <div className="mt-6 flex justify-end border-t border-[#E4E0D8] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded bg-[#161615] px-4 py-2 text-xs font-medium text-white hover:bg-[#2C2C2A]">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

export default WordDialog;