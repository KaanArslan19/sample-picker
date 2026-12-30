"use client";

import { useEffect, useState } from "react";
import { COLUMNS, type SlotKey } from "@/lib/combos";

type Props = {
  slot: SlotKey;
  channel: number;
  value?: string;
  spinning: boolean;
  locked: boolean;
  onToggleLock: () => void;
};

export default function Slot({ slot, channel, value, spinning, locked, onToggleLock }: Props) {
  const [reel, setReel] = useState("");

  // Cycle random values from this column while spinning.
  useEffect(() => {
    if (!spinning) return;
    const col = COLUMNS[slot];
    const id = setInterval(() => setReel(col[Math.floor(Math.random() * col.length)]), 60);
    return () => clearInterval(id);
  }, [spinning, slot]);

  const shown = spinning ? reel : value;

  return (
    <div className="flex items-end gap-3">
      <div className="min-w-0 flex-1">
        <div className="mb-1 flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-violet-300/60 uppercase">
          <span>CH{channel}</span>
          <span className="text-violet-200/80">{slot}</span>
        </div>
        <div className="lcd flex h-14 items-center overflow-hidden rounded-md px-3">
          <span
            className={`lcd-glow truncate font-mono text-lg uppercase sm:text-xl ${spinning ? "opacity-70 blur-[0.5px]" : ""}`}
          >
            {shown ?? "- - - -"}
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1.5">
        <span
          aria-hidden
          className={`h-1.5 w-1.5 rounded-full ${locked ? "bg-accent shadow-[0_0_6px_#d4ff3a]" : "bg-violet-950"}`}
        />
        <button
          type="button"
          aria-pressed={locked}
          aria-label={`${locked ? "Unlock" : "Lock"} ${slot}`}
          onClick={onToggleLock}
          className="pad flex h-14 w-14 items-center justify-center rounded-lg text-violet-300/70 transition-transform active:translate-y-0.5"
        >
          <LockIcon locked={locked} />
        </button>
      </div>
    </div>
  );
}

function LockIcon({ locked }: { locked: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden>
      <rect x="5" y="11" width="14" height="10" rx="2" />
      <path d={locked ? "M8 11V7a4 4 0 0 1 8 0v4" : "M8 11V7a4 4 0 0 1 7.5-1.9"} />
    </svg>
  );
}
