import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { useRegisterSW } from "virtual:pwa-register/react";
import { Download, RefreshCw, Share, SquarePlus, WifiOff } from "lucide-react";
import { bridge } from "../lib/bridge";
import { Button, Modal } from "../components/ui";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

interface PwaState {
  canInstall: boolean;
  isIos: boolean;
  installed: boolean;
  install: () => Promise<boolean>;
  showIosHelp: () => void;
}
const Ctx = createContext<PwaState | null>(null);

const isIosDevice = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || (navigator as Navigator & { standalone?: boolean }).standalone === true;

export function PwaProvider({ children }: { children: ReactNode }) {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(null);
  const [installed, setInstalled] = useState(isStandalone);
  const [iosOpen, setIosOpen] = useState(false);
  const [online, setOnline] = useState(navigator.onLine);
  const [isIos] = useState(isIosDevice);

  const {
    needRefresh: [needRefresh, setNeedRefresh],
    offlineReady: [offlineReady, setOfflineReady],
    updateServiceWorker,
  } = useRegisterSW({
    onRegisteredSW(_url, reg) {
      // Procura nova versão a cada hora enquanto o app estiver aberto
      if (reg) setInterval(() => void reg.update(), 60 * 60 * 1000);
    },
  });

  useEffect(() => {
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    window.addEventListener("online", on);
    window.addEventListener("offline", off);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
      window.removeEventListener("online", on);
      window.removeEventListener("offline", off);
    };
  }, []);

  useEffect(() => {
    if (!offlineReady) return;
    const t = setTimeout(() => setOfflineReady(false), 5000);
    return () => clearTimeout(t);
  }, [offlineReady, setOfflineReady]);

  const install = useCallback(async () => {
    if (!deferred) {
      if (isIos && !installed) setIosOpen(true);
      return false;
    }
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    setDeferred(null);
    return outcome === "accepted";
  }, [deferred, isIos, installed]);

  const canInstall = !installed && (!!deferred || isIos);

  // Exposto ao guia bíblico (botão "Instalar" do menu dele)
  useEffect(() => {
    bridge.canInstall = () => !installed && !!deferred;
    bridge.install = install;
    bridge.showIosHelp = () => setIosOpen(true);
    window.dispatchEvent(new CustomEvent("honra:installable"));
  }, [deferred, installed, install]);

  const value = useMemo(() => ({ canInstall, isIos, installed, install, showIosHelp: () => setIosOpen(true) }), [canInstall, isIos, installed, install]);

  return (
    <Ctx.Provider value={value}>
      {children}

      {!online && (
        <div role="status" className="fixed inset-x-0 top-0 z-[90] flex items-center justify-center gap-2 bg-ink px-4 pb-1.5 pt-[max(6px,env(safe-area-inset-top))] text-sm text-bg">
          <WifiOff className="size-4" aria-hidden /> Você está sem internet. O que já foi aberto continua disponível.
        </div>
      )}

      {(needRefresh || offlineReady) && (
        <div role="status" aria-live="polite" className="fixed inset-x-3 bottom-[calc(88px+env(safe-area-inset-bottom))] z-[85] mx-auto flex max-w-md flex-col gap-3 rounded-xl border border-line bg-card p-4 text-ink shadow-xl sm:flex-row sm:items-center lg:bottom-6">
          <p className="flex-1 text-sm">
            {needRefresh ? (
              <>
                <strong className="block">Nova versão disponível</strong>
                Atualize para receber as melhorias mais recentes.
              </>
            ) : (
              "A Honra está pronta para funcionar sem internet."
            )}
          </p>
          <div className="flex gap-2">
            {needRefresh && (
              <Button size="sm" onClick={() => void updateServiceWorker(true)}>
                <RefreshCw className="size-4" aria-hidden /> Atualizar
              </Button>
            )}
            <Button
              size="sm"
              variant="ghost"
              onClick={() => {
                setNeedRefresh(false);
                setOfflineReady(false);
              }}
            >
              {needRefresh ? "Depois" : "Ok"}
            </Button>
          </div>
        </div>
      )}

      <Modal open={iosOpen} onClose={() => setIosOpen(false)} title="Instalar no iPhone ou iPad" footer={<Button onClick={() => setIosOpen(false)}>Entendi</Button>}>
        <ol className="flex flex-col gap-4 text-[0.95rem]">
          <li className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft font-semibold text-primary">1</span>
            <span>
              No Safari, toque em <strong>Compartilhar</strong> <Share className="inline size-4 align-[-2px]" aria-hidden /> na barra do navegador.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft font-semibold text-primary">2</span>
            <span>
              Role e escolha <strong>Adicionar à Tela de Início</strong> <SquarePlus className="inline size-4 align-[-2px]" aria-hidden />.
            </span>
          </li>
          <li className="flex gap-3">
            <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary-soft font-semibold text-primary">3</span>
            <span>
              Toque em <strong>Adicionar</strong>. O ícone da Honra aparece na tela e o app abre em tela cheia.
            </span>
          </li>
        </ol>
      </Modal>
    </Ctx.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function usePwa() {
  const c = useContext(Ctx);
  if (!c) throw new Error("usePwa precisa de <PwaProvider>");
  return c;
}

export function InstallButton({ className }: { className?: string }) {
  const { canInstall, install } = usePwa();
  if (!canInstall) return null;
  return (
    <Button variant="outline" className={className} onClick={() => void install()}>
      <Download className="size-4" aria-hidden /> Instalar o app
    </Button>
  );
}
