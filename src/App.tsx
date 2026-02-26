import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { CredentialPage } from "./pages/CredentialPage";
import { LoginPage } from "./pages/LoginPage";
import { ToastProvider } from "./components/Toast/ToastContainer";
import { AuthProvider } from "./contexts/AuthProvider";
import { useAuthContext } from "./contexts/useAuthContext";
import { ErrorBoundary } from "./components/ErrorBoundary";
import "./App.css";

const queryClient = new QueryClient();

function AppContent() {
  const { isAuthenticated } = useAuthContext();

  return (
    <div style={{ minHeight: "100vh", backgroundColor: "#F1F5F9" }}>
      {isAuthenticated ? <CredentialPage /> : <LoginPage />}
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <ToastProvider>
            <AppContent />
          </ToastProvider>
        </AuthProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
