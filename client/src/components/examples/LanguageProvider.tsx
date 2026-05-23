import { LanguageProvider, useLanguage } from '../LanguageProvider';

function LanguageContent() {
  const { language, setLanguage, t } = useLanguage();
  
  return (
    <div className="p-4 space-y-4">
      <h3 className="text-lg font-bold">Language Provider</h3>
      <p className="text-muted-foreground">Current language: {language}</p>
      <div className="flex gap-2">
        <button onClick={() => setLanguage("en")} className="px-3 py-1 border rounded">EN</button>
        <button onClick={() => setLanguage("hi")} className="px-3 py-1 border rounded">हि</button>
        <button onClick={() => setLanguage("ta")} className="px-3 py-1 border rounded">த</button>
      </div>
      <p>{t("home.title")}</p>
    </div>
  );
}

export default function LanguageProviderExample() {
  return (
    <LanguageProvider>
      <LanguageContent />
    </LanguageProvider>
  );
}