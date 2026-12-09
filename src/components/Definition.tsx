interface DefinitionProps {
  meaning: string;
}

// Webster's entries are plain text. Only split consecutive numbered senses;
// scripture references such as "19." should stay with their original text.
function splitSenses(paragraph: string) {
  if (!/^1\.\s/.test(paragraph)) return [paragraph];

  const senses: string[] = [];
  let start = 0;
  let next = 2;
  const markers = /\s(\d+)\.\s+(?=[A-Z[(])/g;
  let match: RegExpExecArray | null;

  while ((match = markers.exec(paragraph)) !== null) {
    if (Number(match[1]) !== next) continue;
    senses.push(paragraph.slice(start, match.index).trim());
    start = match.index + 1;
    next++;
  }
  senses.push(paragraph.slice(start).trim());
  return senses;
}

function Definition({ meaning }: DefinitionProps) {
  const paragraphs = meaning.trim().split(/\n\s*\n/).filter(Boolean);

  return (
    <div className="mt-6 space-y-7">
      {paragraphs.map((paragraph, paragraphIndex) => {
        const senses = splitSenses(paragraph);
        return (
          <div key={paragraphIndex} className={paragraphIndex > 0 ? 'border-t border-[#E4E0D8] pt-6' : ''}>
            {senses.length > 1 ? (
              <ol className="space-y-5">
                {senses.map((sense, senseIndex) => {
                  const text = sense.replace(/^\d+\.\s*/, '');
                  return (
                    <li key={senseIndex} className="grid grid-cols-[2rem_1fr] gap-2">
                      <span className="pt-1 font-mono text-xs text-[#8C887F]">{senseIndex + 1}.</span>
                      <p className="whitespace-pre-wrap text-sm leading-7 text-[#161615]">{text}</p>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <p className="whitespace-pre-wrap text-sm leading-7 text-[#161615]">{paragraph}</p>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default Definition;
