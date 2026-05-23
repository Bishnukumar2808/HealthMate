import { Dashboard } from '../Dashboard';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function DashboardExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <Dashboard />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}