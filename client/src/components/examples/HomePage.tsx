import { HomePage } from '../HomePage';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function HomePageExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <HomePage />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}