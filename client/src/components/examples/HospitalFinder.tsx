import { HospitalFinder } from '../HospitalFinder';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function HospitalFinderExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <HospitalFinder />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}