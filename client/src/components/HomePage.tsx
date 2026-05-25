import { Link } from "wouter";
import { ArrowRight, Stethoscope, Heart, MapPin, BarChart3, FileText, AlertTriangle, Shield, Clock, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "./LanguageProvider";
import heroImage from "@assets/stock_images/medical_stethoscope__00cc7f66.jpg";
import healthTechImage from "@assets/stock_images/modern_healthcare_te_a4265010.jpg";
import medicalCareImage from "@assets/stock_images/medical_stethoscope__eadb0796.jpg";

const features = [
  {
    href: "/skin-analyzer",
    icon: Stethoscope,
    titleKey: "home.features.skinAnalysis.title",
    descriptionKey: "home.features.skinAnalysis.description",
    color: "bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400",
    badge: "AI Powered"
  },
  {
    href: "/symptom-checker",
    icon: Heart,
    titleKey: "home.features.symptomChecker.title",
    descriptionKey: "home.features.symptomChecker.description",
    color: "bg-green-50 dark:bg-green-950/20 text-green-600 dark:text-green-400",
    badge: "Chat Based"
  },
  {
    href: "/hospital-finder",
    icon: MapPin,
    titleKey: "home.features.hospitalFinder.title",
    descriptionKey: "home.features.hospitalFinder.description",
    color: "bg-purple-50 dark:bg-purple-950/20 text-purple-600 dark:text-purple-400",
    badge: "Real-time"
  },
  {
    href: "/dashboard",
    icon: BarChart3,
    titleKey: "home.features.dashboard.title",
    descriptionKey: "home.features.dashboard.description",
    color: "bg-orange-50 dark:bg-orange-950/20 text-orange-600 dark:text-orange-400",
    badge: "Analytics"
  },
  {
    href: "/medical-reports",
    icon: FileText,
    titleKey: "home.features.medicalReports.title",
    descriptionKey: "home.features.medicalReports.description",
    color: "bg-indigo-50 dark:bg-indigo-950/20 text-indigo-600 dark:text-indigo-400",
    badge: "Smart Analysis"
  },
  {
    href: "/emergency",
    icon: AlertTriangle,
    titleKey: "home.features.emergency.title",
    descriptionKey: "home.features.emergency.description",
    color: "bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400",
    badge: "24/7 Available"
  }
];

const stats = [
  { icon: Users, value: "10,000+", label: "Active Users" },
  { icon: Shield, value: "99.9%", label: "Uptime" },
  { icon: Clock, value: "24/7", label: "Support" },
  { icon: Stethoscope, value: "50+", label: "Health Checks" }
];

export function HomePage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative py-16 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Medical healthcare background" 
            className="w-full h-full object-cover opacity-10 blur-sm"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-health-success/5" />
        </div>
        <div className="container mx-auto max-w-4xl relative z-10">
          <Badge variant="secondary" className="mb-4 bg-primary/10 border border-primary/20 text-primary hover:bg-primary/20 transition-colors uppercase tracking-wider text-xs px-3 py-1 font-semibold rounded-full">
            AI-Powered Healthcare Platform
          </Badge>
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-primary to-[#0f766e] bg-clip-text text-transparent mb-6 animate-in slide-in-from-bottom-4 duration-1000">
            {t("home.title")}
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-4 animate-in slide-in-from-bottom-4 duration-1000 delay-200">
            {t("home.subtitle")}
          </p>
          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto animate-in slide-in-from-bottom-4 duration-1000 delay-300">
            {t("home.description")}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-in slide-in-from-bottom-4 duration-1000 delay-500">
            <Link href="/symptom-checker">
              <Button size="lg" className="w-full sm:w-auto transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 shadow-sm" data-testid="button-get-started">
                Get Started
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
            <Link href="/emergency">
              <Button variant="destructive" size="lg" className="w-full sm:w-auto bg-health-emergency hover:bg-health-emergency/95 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 shadow-sm" data-testid="button-emergency-access">
                <AlertTriangle className="mr-2 h-4 w-4" />
                Emergency Access
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center">
                  <div className="flex justify-center mb-2">
                    <Icon className="h-8 w-8 text-primary" />
                  </div>
                  <div className="text-2xl md:text-3xl font-bold text-foreground" data-testid={`stat-value-${index}`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground" data-testid={`stat-label-${index}`}>
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-16 px-4 relative">
        <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-1/3 h-64 opacity-5 hidden lg:block">
          <img 
            src={healthTechImage} 
            alt="Healthcare technology" 
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
        <div className="container mx-auto relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Complete Healthcare Solution
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Access comprehensive health tools designed to keep you healthy and informed
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              
              return (
                 <Link key={index} href={feature.href}>
                  <Card className="h-full cursor-pointer subtle-glass-card hover:-translate-y-1 hover:shadow-md hover:border-border/80 transition-all duration-300 group" data-testid={`feature-card-${index}`}>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${feature.color} group-hover:scale-105 transition-all duration-300`}>
                          <Icon className="h-6 w-6" />
                        </div>
                        <Badge variant="secondary" className="text-xs group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                          {feature.badge}
                        </Badge>
                      </div>
                      <CardTitle className="group-hover:text-primary transition-colors duration-300">
                        {t(feature.titleKey)}
                      </CardTitle>
                      <CardDescription className="group-hover:text-foreground/80 transition-colors duration-300">
                        {t(feature.descriptionKey)}
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center text-sm text-primary font-medium group-hover:text-primary/80 transition-colors duration-300">
                        Learn more
                        <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1.5 transition-transform duration-300" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src={medicalCareImage} 
            alt="Medical care" 
            className="w-full h-full object-cover opacity-10"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/80 to-primary/60" />
        </div>
        <div className="container mx-auto text-center relative z-10">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Start Your Health Journey Today
          </h2>
          <p className="text-lg opacity-90 mb-8 max-w-2xl mx-auto">
            Join thousands of users who trust HealthMate for their healthcare needs
          </p>
          <Link href="/symptom-checker">
            <Button size="lg" variant="secondary" className="hover:scale-105 transition-transform duration-200 shadow-lg" data-testid="button-start-journey">
              Begin Health Check
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}