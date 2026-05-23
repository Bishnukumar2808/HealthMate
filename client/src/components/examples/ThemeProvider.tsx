import { ThemeProvider } from '../ThemeProvider';

export default function ThemeProviderExample() {
  return (
    <ThemeProvider>
      <div className="p-4 space-y-4">
        <h3 className="text-lg font-bold">Theme Provider</h3>
        <p className="text-muted-foreground">Provides theme context for the application</p>
        <div className="p-4 border rounded-lg bg-card">
          <p>Theme provider is active - check the theme toggle in navigation</p>
        </div>
      </div>
    </ThemeProvider>
  );
}