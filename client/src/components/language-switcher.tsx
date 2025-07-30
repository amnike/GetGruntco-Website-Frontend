import { useLanguage } from "@/hooks/use-language";
import { Button } from "@/components/ui/button";

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  return (
    <div className="fixed top-4 right-4 z-50">
      <div className="bg-white shadow-lg rounded-lg p-2 flex space-x-2">
        <Button
          variant={language === "en" ? "default" : "ghost"}
          size="sm"
          onClick={() => setLanguage("en")}
          className="px-3 py-1 rounded text-sm font-medium transition-colors duration-200"
        >
          EN
        </Button>
        <Button
          variant={language === "ar" ? "default" : "ghost"}
          size="sm"
          onClick={() => setLanguage("ar")}
          className="px-3 py-1 rounded text-sm font-medium transition-colors duration-200"
        >
          AR
        </Button>
      </div>
    </div>
  );
}
