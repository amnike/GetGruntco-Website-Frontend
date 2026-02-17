import { useRegion } from "@/hooks/use-region";

export function RegionSwitcher() {
  const { region, setRegion } = useRegion();

  const languages = [
    { code: "en" as const, label: "English" },
    { code: "ar" as const, label: "العربية" },
  ];

  return (
    <div className="flex items-center justify-center gap-4 py-4">
      <span className="text-xs text-gray-500 uppercase tracking-wider">Language</span>
      <div className="flex items-center gap-2">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => setRegion(lang.code)}
            className={`px-3 py-1.5 rounded-full text-sm transition-colors ${
              region === lang.code
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {lang.label}
          </button>
        ))}
      </div>
    </div>
  );
}
