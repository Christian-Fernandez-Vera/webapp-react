import { Loader2 } from "lucide-react";

export default function Loader({ text = "Caricamento in corso..." }) {
  return (
    <div className="flex items-center gap-3 py-10 text-brand-muted">
      <Loader2 className="w-5 h-5 text-brand-accent animate-spin" />
      <span className="text-sm font-medium tracking-wide">{text}</span>
    </div>
  );
}