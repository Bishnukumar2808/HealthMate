import { Navigation } from '../Navigation';
import { ThemeProvider } from '../ThemeProvider';
import { LanguageProvider } from '../LanguageProvider';

export default function NavigationExample() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <div className="min-h-screen bg-background">
          <Navigation />
          <div className="p-8">
            <h3 className="text-lg font-bold mb-4">Navigation Component</h3>
            <p className="text-muted-foreground">
              Responsive navigation with theme toggle, language selector, and emergency SOS button
            </p>
          </div>
        </div>
      </LanguageProvider>
    </ThemeProvider>
  );
}