import type { Pick } from "@/lib/roll";

type Props = {
  history: Pick[];
  onSelect: (p: Pick) => void;
  onClear: () => void;
};

export default function History({ history, onSelect, onClear }: Props) {
  return (
    <section>
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-violet-300/60">
        <span>PATTERN · LAST {history.length}/10</span>
        {history.length > 0 && (
          <button type="button" onClick={onClear} className="tracking-[0.2em] hover:text-accent">
            CLEAR
          </button>
        )}
      </div>
      {history.length === 0 ? (
        <p className="lcd rounded-md px-3 py-3 font-mono text-xs text-violet-300/40">NO STEPS YET</p>
      ) : (
        <ol className="lcd divide-y divide-violet-500/10 rounded-md">
          {history.map((p, i) => (
            <li key={i}>
              <button
                type="button"
                onClick={() => onSelect(p)}
                className="flex w-full items-baseline gap-3 px-3 py-2 text-left font-mono text-xs hover:bg-violet-500/10"
              >
                <span className="text-accent/70">{String(i + 1).padStart(2, "0")}</span>
                <span className="min-w-0 flex-1 truncate">
                  <span className="text-violet-300/60">{p.country} / {p.genre} / </span>
                  <span className="lcd-glow">{p.subgenre}</span>
                </span>
              </button>
            </li>
          ))}
        </ol>
      )}
    </section>
  );
}
