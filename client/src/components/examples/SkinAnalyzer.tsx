import { SkinAnalyzer } from '../SkinAnalyzer';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function SkinAnalyzerExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <SkinAnalyzer />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}