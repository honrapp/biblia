import { lazy, Suspense, type ComponentType } from "react";
import { Navigate, Route, Routes } from "react-router";
import { AccountSync, AppShell, ScreenGate } from "./components/AppShell";
import { AppRouteSync, LegacyHost, LegacySync, LinkInterceptor } from "./components/legacy";
import { Toaster } from "./components/toast";
import { GuestOnly, RequireAuth, RequireRole } from "./auth/guards";

/* Páginas carregadas sob demanda (o guia bíblico já é grande; a área React fica leve). */
function page<T>(loader: () => Promise<T>, name: keyof T) {
  return lazy(async () => ({ default: (await loader())[name] as ComponentType }));
}
const auth = () => import("./pages/auth");
const LoginPage = page(auth, "LoginPage");
const SignupPage = page(auth, "SignupPage");
const ForgotPasswordPage = page(auth, "ForgotPasswordPage");
const ResetPasswordPage = page(auth, "ResetPasswordPage");
const AuthCallbackPage = page(auth, "AuthCallbackPage");
const home = () => import("./pages/home");
const OnboardingPage = page(home, "OnboardingPage");
const library = () => import("./pages/library");
const LibraryPage = page(library, "LibraryPage");
const ContentPage = page(library, "ContentPage");
const MySpacePage = page(() => import("./pages/myspace"), "MySpacePage");
const profile = () => import("./pages/profile");
const ProfilePage = page(profile, "ProfilePage");
const NotificationsPage = page(profile, "NotificationsPage");
const EditProfilePage = page(profile, "EditProfilePage");
const SettingsPage = page(profile, "SettingsPage");
const AdminPage = page(() => import("./pages/admin"), "AdminPage");
const statics = () => import("./pages/static");
const TermsPage = page(statics, "TermsPage");
const PrivacyPage = page(statics, "PrivacyPage");
const ForbiddenPage = page(statics, "ForbiddenPage");
const NotFoundPage = page(statics, "NotFoundPage");

export default function App() {
  return (
    <>
      <LinkInterceptor />
      <AppRouteSync />
      <AccountSync />
      <LegacySync />
      <Toaster />
      <Suspense fallback={null}>
        <Routes>
          {/* Visitante e usuário: guia bíblico completo (conteúdo público) */}
          <Route path="/" element={<LegacyHost />} />
          <Route path="/index.html" element={<LegacyHost />} />

          {/* Demais telas: desenhadas dentro do layout do guia (mesmo menu e cabeçalho) */}
          <Route element={<AppShell />}>
            {/* Autenticação e páginas institucionais */}
            <Route path="/entrar" element={<GuestOnly><LoginPage /></GuestOnly>} />
            <Route path="/cadastro" element={<GuestOnly><SignupPage /></GuestOnly>} />
            <Route path="/recuperar-senha" element={<ForgotPasswordPage />} />
            <Route path="/redefinir-senha" element={<ResetPasswordPage />} />
            <Route path="/auth/callback" element={<AuthCallbackPage />} />
            <Route path="/boas-vindas" element={<RequireAuth><OnboardingPage /></RequireAuth>} />
            <Route path="/termos" element={<TermsPage />} />
            <Route path="/privacidade" element={<PrivacyPage />} />
            {/* Público */}
            <Route path="/biblioteca" element={<ScreenGate screen="biblioteca"><LibraryPage /></ScreenGate>} />
            <Route path="/biblioteca/:slug" element={<ScreenGate screen="biblioteca"><ContentPage /></ScreenGate>} />
            {/* Área do usuário (USER, ADMIN e SUPERADMIN) */}
            {/* "Meu início" foi removido: os quadros estão no Perfil e a tela inicial é o Início do guia */}
            <Route path="/inicio" element={<Navigate to="/" replace />} />
            <Route path="/meu-espaco" element={<RequireAuth><ScreenGate screen="meu-espaco"><MySpacePage /></ScreenGate></RequireAuth>} />
            <Route path="/perfil" element={<RequireAuth><ProfilePage /></RequireAuth>} />
            <Route path="/perfil/editar" element={<RequireAuth><EditProfilePage /></RequireAuth>} />
            <Route path="/configuracoes" element={<RequireAuth><SettingsPage /></RequireAuth>} />
            <Route path="/notificacoes" element={<RequireAuth><NotificationsPage /></RequireAuth>} />
            {/* Administração: o banco também valida o papel em cada operação */}
            <Route path="/admin" element={<RequireRole roles={["admin", "superadmin"]}><AdminPage /></RequireRole>} />
            <Route path="/acesso-negado" element={<ForbiddenPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}
