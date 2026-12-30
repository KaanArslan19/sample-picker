"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { roll, stats, type Locks, type Pick } from "@/lib/roll";
import { optionCount, type SlotKey } from "@/lib/combos";
import { useHistory } from "@/lib/useHistory";
import Slot from "./Slot";
import RollButton from "./RollButton";
import LinkButtons from "./LinkButtons";
import History from "./History";

const SLOTS: SlotKey[] = ["country", "genre", "subgenre"];
const STOP_AT = { country: 350, genre: 500, subgenre: 650 }; // staggered reel stops (ms)
const NONE = { country: false, genre: false, subgenre: false };

export default function Picker() {
  const [pick, setPick] = useState<Pick | null>(null);
  const [locks, setLocks] = useState<Locks>({});
  const [spinning, setSpinning] = useState<Record<SlotKey, boolean>>(NONE);
  const [rolling, setRolling] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const { history, add, clear } = useHistory();

  const later = (fn: () => void, ms: number) => setTimeout(fn, ms);

  const doRoll = useCallback(() => {
    if (rolling) return;
    if (pick && optionCount(pick, locks) <= 1) {
      setShakeKey((k) => k + 1);
      return;
    }
    const next = roll(pick ?? undefined, locks);
    const spinSlots = SLOTS.filter((s) => !pick || !locks[s]);

    setRolling(true);
    setPick(next);
    setSpinning({ ...NONE, ...Object.fromEntries(spinSlots.map((s) => [s, true])) });
    for (const s of spinSlots) later(() => setSpinning((sp) => ({ ...sp, [s]: false })), STOP_AT[s]);
    later(() => {
      setRolling(false);
      add(next);
    }, STOP_AT.subgenre);
  }, [rolling, pick, locks, add]);

  // First roll after mount (Math.random can't run during prerender).
  const didInit = useRef(false);
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    doRoll();
  }, [doRoll]);

  // Spacebar rolls, unless focus is on a control that uses Space itself.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== "Space" || e.repeat) return;
      const t = e.target as HTMLElement;
      if (t.closest("button, a, input, textarea, select")) return;
      e.preventDefault();
      setPressed(true);
      later(() => setPressed(false), 120);
      doRoll();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [doRoll]);

  const stuck = !!pick && !rolling && optionCount(pick, locks) <= 1;

  return (
    <div className="matte relative w-full max-w-md self-start rounded-2xl border border-panel-edge p-5 shadow-[0_20px_60px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.05)] sm:p-6">
      {["left-2 top-2", "right-2 top-2", "left-2 bottom-2", "right-2 bottom-2"].map((pos) => (
        <span key={pos} aria-hidden className={`absolute ${pos} h-1.5 w-1.5 rounded-full bg-violet-950 shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)]`} />
      ))}

      <header className="mb-5 flex items-baseline justify-between font-mono">
        <h1 className="text-xs font-bold tracking-[0.3em] text-violet-100">
          RGP-{stats.combos}
          <span className="ml-2 font-normal text-violet-300/50">· GENRE SEQUENCER</span>
        </h1>
        <span className="text-[10px] tracking-widest text-violet-300/40">{stats.countries} CTRY</span>
      </header>

      <div className="space-y-4">
        {SLOTS.map((s, i) => (
          <Slot
            key={s}
            slot={s}
            channel={i + 1}
            value={pick?.[s]}
            spinning={spinning[s]}
            locked={!!locks[s]}
            onToggleLock={() => setLocks((l) => ({ ...l, [s]: !l[s] }))}
          />
        ))}
      </div>

      <div key={shakeKey} className={`mt-6 ${shakeKey ? "shake" : ""}`}>
        <RollButton onRoll={doRoll} pressed={pressed} disabled={rolling} />
      </div>
      <p className="mt-2 h-4 text-center font-mono text-[10px] tracking-[0.2em] text-accent/70">
        {stuck ? "NOTHING LEFT TO ROLL · UNLOCK A SLOT" : ""}
      </p>

      <div className="mt-3">
        <LinkButtons pick={pick} disabled={rolling} />
      </div>

      <div className="mt-6">
        <History history={history} onSelect={setPick} onClear={clear} />
      </div>
    </div>
  );
}
