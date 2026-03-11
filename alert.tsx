import { Link, useLocation } from "wouter";
import { ReactNode, useState, useEffect, useRef } from "react";
import { Briefcase, FileText, BrainCircuit, Sparkles, Globe, Menu, X, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAnalysisContext } from "@/context/AnalysisContext";

export function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const { language, setLanguage, t } = useAnalysisContext();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const navItems = [
    { href: "/", label: t("home"), icon: Briefcase, key: "Home" },
    { href: "/upload", label: t("uploadBtn"), icon: FileText, key: "Upload" },
    { href: "/interview", label: t("interviewBtn"), icon: BrainCircuit, key: "Interview" },
    { href: "/hr-matching", label: t("hrNav"), icon: Users, key: "HrMatching" },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className={`min-h-screen flex flex-col bg-background font-sans hero-gradient ${language === 'ar' ? 'font-arabic' : ''}`}>
      <header className="sticky top-0 z-50 w-full bg-background/60 backdrop-blur-2xl border-b border-white/[0.06]">
        <div className="max-w-7xl mx-auto flex h-14 sm:h-16 items-center px-4 sm:px-6 lg:px-8 gap-2 sm:gap-0">
          <Link href="/" className="flex items-center gap-2 sm:gap-2.5 me-auto sm:me-6 md:me-10 group shrink-0">
            <div className="h-7 w-7 sm:h-8 sm:w-8 rounded-lg sm:rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-lg shadow-primary/30">
              <Sparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
            </div>
            <span className="font-arabic font-bold text-lg sm:text-xl tracking-tight text-foreground">
              {language === 'ar' ? 'خُطاك' : 'Khutak'}
            </span>
          </Link>
          
          <nav className="hidden md:flex items-center gap-0.5 flex-1">
            {navItems.map((item) => {
              const isActive = location === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex items-center gap-2 px-3.5 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 whitespace-nowrap
                    ${isActive 
                      ? "bg-primary/15 text-primary shadow-sm shadow-primary/10" 
                      : "text-muted-foreground hover:bg-white/[0.05] hover:text-foreground"
                    }
                  `}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-1 sm:gap-1.5 shrink-0 sm:ms-auto">
            <Button 
              variant="ghost" 
              size="sm" 
              className="gap-1.5 sm:gap-2 px-2 sm:px-3 rounded-xl text-muted-foreground hover:text-foreground hover:bg-white/[0.05] h-8 sm:h-9"
              onClick={() => setLanguage(language === "en" ? "ar" : "en")}
            >
              <Globe className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
              <span className="text-xs sm:text-[13px] font-medium">{language === "en" ? "Arabic" : "English"}</span>
            </Button>
            <Button variant="default" className="hidden sm:flex items-center gap-2 font-semibold rounded-xl px-5 text-[13px] shadow-lg shadow-primary/25 premium-btn" asChild>
              <Link href="/upload">
                <FileText className="h-4 w-4 shrink-0" />
                <span>{t("uploadBtn")}</span>
              </Link>
            </Button>
          </div>

          <Button
            id="mobileMenuBtn"
            variant="ghost"
            size="icon"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-foreground hover:bg-white/[0.05] rounded-xl h-8 w-8 sm:h-9 sm:w-9 shrink-0"
          >
            {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {isMenuOpen && (
          <div 
            id="mobileMenuPanel"
            ref={menuRef}
            className="md:hidden border-b border-white/[0.06] bg-background/95 backdrop-blur-2xl animate-in slide-in-from-top duration-200"
          >
            <nav className="flex flex-col p-3 gap-1">
              {navItems.map((item) => {
                const isActive = location === item.href;
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`
                      flex items-center gap-3 px-4 py-3 rounded-xl text-[15px] font-medium transition-all
                      ${isActive 
                        ? "bg-primary/15 text-primary" 
                        : "text-muted-foreground active:bg-white/[0.05]"
                      }
                    `}
                  >
                    <Icon className="h-5 w-5 shrink-0" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 flex flex-col relative">
        {children}
      </main>

      <footer className="border-t border-white/[0.06] bg-background/50 backdrop-blur-sm mt-auto ambient-glow ambient-glow-center">
        <div className="max-w-7xl mx-auto px-4 py-5 sm:py-6 sm:px-6 lg:px-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-between relative z-10">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-lg bg-gradient-to-br from-primary to-accent flex items-center justify-center shadow-md shadow-primary/20">
              <Sparkles className="h-3 w-3 text-white" />
            </div>
            <span className="font-arabic font-semibold text-base text-foreground">{language === 'ar' ? 'خُطاك' : 'Khutak'}</span>
          </div>
          <p className="text-xs text-muted-foreground/60 text-center sm:text-start">
            © {new Date().getFullYear()} {language === 'ar' ? 'خُطاك' : 'Khutak'}. {t("heroDescription")}
          </p>
        </div>
      </footer>
    </div>
  );
}
