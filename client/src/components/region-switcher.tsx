import { useRegion } from "@/hooks/use-region";

export function RegionSwitcher() {
  const { region, setRegion } = useRegion();

  const regions = [
    { code: "en" as const, name: "North America", flag: "🇺🇸" },
    { code: "eg" as const, name: "مصر", flag: "🇪🇬" },
    { code: "sa" as const, name: "السعودية", flag: "🇸🇦" },
  ];

  return (
    <div className="flex items-center justify-center gap-4 py-4">
      <span className="text-xs text-gray-500 uppercase tracking-wider">Region</span>
      <div className="flex items-center gap-2">
        {regions.map((r) => (
          <button
            key={r.code}
            onClick={() => setRegion(r.code)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm transition-colors ${
              region === r.code
                ? "bg-gray-900 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            <span>{r.flag}</span>
            <span>{r.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
