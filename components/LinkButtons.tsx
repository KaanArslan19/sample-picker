import { links, type Pick } from "@/lib/roll";

export default function LinkButtons({ pick, disabled }: { pick: Pick | null; disabled: boolean }) {
  const off = !pick || disabled;
  const urls = pick ? links(pick) : null;
  const cls =
    "pad flex h-12 flex-1 items-center justify-center rounded-lg font-mono text-xs tracking-[0.2em] text-violet-100 transition-colors hover:text-accent";
  const offCls = off ? " pointer-events-none opacity-40" : "";

  return (
    <div className="flex gap-3">
      <a href={urls?.spotify} target="_blank" rel="noopener noreferrer" aria-disabled={off} className={cls + offCls}>
        OPEN IN SPOTIFY ▸
      </a>
      <a href={urls?.youtube} target="_blank" rel="noopener noreferrer" aria-disabled={off} className={cls + offCls}>
        SEARCH YOUTUBE ▸
      </a>
    </div>
  );
}
