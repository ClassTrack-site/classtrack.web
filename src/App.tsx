import { AuthProvider } from '@/app/providers/AuthProvider';
import { AppRouter } from '@/routes/AppRouter';
import { ErrorBoundary } from '@/shared/components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary title="Error inesperado en ClassTrack">
      <AuthProvider>
        <AppRouter />
      </AuthProvider>
    </ErrorBoundary>
  );
}
