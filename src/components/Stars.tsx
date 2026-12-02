import { Star } from "lucide-react";
export default function Stars({ value, onChange }: { value: number; onChange?: (v: number) => void }) {
  return <div className="flex gap-1">{[1, 2, 3, 4, 5].map(v => (
    <button key={v} type="button" onClick={() => onChange?.(v)} aria-label={`${v} star`}><Star size={22} className={v <= value ? "fill-accent text-accent" : "text-slate-300"} /></button>
  ))}</div>;
}
