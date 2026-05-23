import { SymptomChecker } from '../SymptomChecker';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function SymptomCheckerExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <SymptomChecker />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}