import { MedicalReports } from '../MedicalReports';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function MedicalReportsExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <MedicalReports />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}