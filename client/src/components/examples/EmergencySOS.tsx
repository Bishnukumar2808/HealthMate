import { EmergencySOS } from '../EmergencySOS';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function EmergencySOSExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <EmergencySOS />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}