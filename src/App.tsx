import { AppRouter } from '@/app/routes/AppRouter';
import { AuthProvider } from '@/app/providers/AuthProvider';
import { ThemeProvider } from '@/app/providers/ThemeProvider';
import { ToastProvider } from '@/app/providers/ToastProvider';
import { ChatRealtimeProvider } from '@/features/chat/ChatRealtimeProvider';
import { NotificationProvider } from '@/features/notifications/NotificationProvider';
export function App() {
  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <ChatRealtimeProvider>
            <NotificationProvider>
              <AppRouter />
            </NotificationProvider>
          </ChatRealtimeProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
