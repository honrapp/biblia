import { useEffect, useState } from "react";
import { CircleAlert, Check, Info } from "lucide-react";
import { cx } from "./ui";

type Tone = "ok" | "error" | "info";
interface ToastItem {
  id: number;
  msg: string;
  tone: Tone;
}

const listeners = new Set<(t: ToastItem) => void>();
let seq = 0;

/** Mostra um aviso curto (região aria-live). Pode ser chamado de qualquer lugar. */
// eslint-disable-next-line react-refresh/only-export-components
export function toast(msg: string, tone: Tone = "ok") {
  const item = { id: ++seq, msg, tone };
  listeners.forEach(l => l(item));
}

export function Toaster() {
  const [items, setItems] = useState<ToastItem[]>([]);
  useEffect(() => {
    const on = (t: ToastItem) => {
      setItems(list => [...list.slice(-2), t]);
      setTimeout(() => setItems(list => list.filter(x => x.id !== t.id)), t.tone === "error" ? 6000 : 3200);
    };
    listeners.add(on);
    return () => {
      listeners.delete(on);
    };
  }, []);
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-[calc(88px+env(safe-area-inset-bottom))] z-[80] flex flex-col items-center gap-2 px-4 lg:bottom-6">
      {items.map(t => (
        <div
          key={t.id}
          role={t.tone === "error" ? "alert" : "status"}
          className={cx(
            "pointer-events-auto flex max-w-md items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium shadow-lg",
            t.tone === "error" ? "bg-danger text-white" : "bg-ink text-bg",
          )}
        >
          {t.tone === "ok" ? <Check className="size-4 shrink-0" aria-hidden /> : t.tone === "error" ? <CircleAlert className="size-4 shrink-0" aria-hidden /> : <Info className="size-4 shrink-0" aria-hidden />}
          {t.msg}
        </div>
      ))}
    </div>
  );
}
