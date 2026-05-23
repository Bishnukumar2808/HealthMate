import { useState } from "react";
import { Link, useLocation } from "wouter";
import { Moon, Sun, Monitor, Menu, Heart, Stethoscope, MapPin, BarChart3, FileText, AlertTriangle, Sparkles, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "./ThemeProvider";
import { useLanguage } from "./LanguageProvider";

const navItems = [
  { href: "/", key: "nav.home", icon: Heart },
  { href: "/skin-analyzer", key: "nav.skinAnalyzer", icon: Stethoscope },
  { href: "/symptom-checker", key: "nav.symptomChecker", icon: Heart },
  { href: "/hospital-finder", key: "nav.hospitalFinder", icon: MapPin },
  { href: "/dashboard", key: "nav.dashboard", icon: BarChart3 },
  { href: "/medical-reports", key: "nav.medicalReports", icon: FileText },
];

export function Navigation() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const ThemeIcon = theme === "dark" ? Sun : theme === "light" ? Moon : Monitor;

  const toggleTheme = () => {
    if (theme === "light") setTheme("dark");
    else if (theme === "dark") setTheme("system");
    else setTheme("light");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 shadow-sm">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-2 hover-elevate rounded-lg px-3 py-2 transition-all duration-200 group">
            <div className="relative">
              <Heart className="h-7 w-7 text-health-success group-hover:scale-110 transition-transform duration-200" />
              <Sparkles className="h-3 w-3 text-primary absolute -top-1 -right-1 group-hover:animate-pulse" />
            </div>
            <span className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">HealthMate</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.href;
              
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 hover-elevate ${
                    isActive 
                      ? "bg-primary text-primary-foreground shadow-md" 
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                  }`}
                  data-testid={`nav-${item.href.slice(1) || "home"}`}
                >
                  <Icon className={`h-4 w-4 transition-transform duration-200 ${isActive ? '' : 'group-hover:scale-110'}`} />
                  <span className="relative">
                    {t(item.key)}
                    {isActive && (
                      <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-foreground rounded-full" />
                    )}
                  </span>
                </Link>
              );
            })}
          </nav>

          {/* Right side controls */}
          <div className="flex items-center space-x-3">
            {/* Emergency SOS Button */}
            <Link href="/emergency" data-testid="button-emergency">
              <Button
                variant="destructive"
                size="sm"
                className="bg-health-emergency hover:bg-health-emergency/90 text-white font-bold animate-pulse hover:animate-none hover:shadow-lg transition-all duration-200 hover:scale-105"
              >
                <AlertTriangle className="h-4 w-4 mr-2" />
                {t("nav.emergency")}
              </Button>
            </Link>

            {/* Language Selector Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hover-elevate relative group"
                  data-testid="button-language-toggle"
                >
                  <Globe className="h-5 w-5 group-hover:scale-105 transition-transform duration-200" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setLanguage("en")} className={language === "en" ? "bg-accent font-semibold" : ""}>
                  English
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("hi")} className={language === "hi" ? "bg-accent font-semibold" : ""}>
                  हिन्दी (Hindi)
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setLanguage("ta")} className={language === "ta" ? "bg-accent font-semibold" : ""}>
                  தமிழ் (Tamil)
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            {/* Theme Toggle */}
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleTheme}
              className="hover-elevate relative group"
              data-testid="button-theme-toggle"
            >
              <ThemeIcon className="h-5 w-5 group-hover:rotate-12 transition-transform duration-200" />
            </Button>

            {/* Mobile Menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon" className="hover-elevate" data-testid="button-mobile-menu">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-4 mt-8">
                  <div className="flex items-center space-x-2 mb-4 pb-4 border-b">
                    <Heart className="h-6 w-6 text-health-success" />
                    <span className="text-lg font-bold">HealthMate</span>
                  </div>
                  {navItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = location === item.href;
                    
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setIsOpen(false)}
                        className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200 hover-elevate ${
                          isActive 
                            ? "bg-primary text-primary-foreground shadow-md" 
                            : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                        }`}
                        data-testid={`mobile-nav-${item.href.slice(1) || "home"}`}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{t(item.key)}</span>
                      </Link>
                    );
                  })}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}