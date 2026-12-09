import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App";
import { AuthProvider } from "./auth/AuthProvider";
import { PwaProvider } from "./pwa/PwaProvider";
import { applyTheme, getTheme } from "./lib/bridge";
import { isSupabaseConfigured } from "./lib/env";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 30_000, retry: 1, refetchOnWindowFocus: false },
    mutations: { retry: 0 },
  },
});

// Tema automático acompanha o sistema em tempo real
matchMedia("(prefers-color-scheme: dark)").addEventListener("change", () => {
  if (getTheme() === "system") applyTheme("system");
});

if (!isSupabaseConfigured) console.warn("Honra: VITE_SUPABASE_URL e VITE_SUPABASE_PUBLISHABLE_KEY não configuradas. Veja .env.example.");

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <AuthProvider>
          <PwaProvider>
            <App />
          </PwaProvider>
        </AuthProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>,
);
