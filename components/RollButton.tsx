"use client";

type Props = {
  onRoll: () => void;
  pressed: boolean;
  disabled: boolean;
};

export default function RollButton({ onRoll, pressed, disabled }: Props) {
  return (
    <button
      type="button"
      onClick={onRoll}
      disabled={disabled}
      data-pressed={pressed}
      className="metal flex h-20 w-full items-center justify-between rounded-xl px-6 font-mono transition-transform duration-75 disabled:cursor-wait"
    >
      <span className="text-2xl font-bold tracking-[0.25em]">ROLL</span>
      <span className="rounded border border-black/30 px-2 py-0.5 text-[10px] tracking-widest opacity-70">
        SPACE
      </span>
    </button>
  );
}
