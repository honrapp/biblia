import { useEffect } from "react";

/** Define o título da aba (e o que leitores de tela anunciam ao trocar de página). */
export function useTitle(title: string | undefined) {
  useEffect(() => {
    if (title) document.title = `${title} · Honra`;
  }, [title]);
}
