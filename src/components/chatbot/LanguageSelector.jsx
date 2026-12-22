import React from "react";
import { Languages } from "lucide-react";
import { LANGUAGES } from "../../constants/languages";

export default function LanguageSelector({
  selectedLanguage = "en-IN",
  onSelectLanguage = () => { },
  className = "",
  size = "normal",
}) {
  return (
    <div className={`relative flex items-center select-none ${className}`}>
      <Languages
        size={size === "small" ? 13 : 15}
        className="absolute left-2 text-blue-400 pointer-events-none z-10"
      />
      <select
        value={selectedLanguage}
        onChange={(e) => onSelectLanguage(e.target.value)}
        aria-label="Select voice input language"
        title="Select voice input language (14 Indian Languages)"
        className={`pl-6 pr-2 py-1 bg-slate-800 border border-slate-700/80 text-slate-200 rounded-lg focus:outline-none focus:border-blue-500 appearance-none cursor-pointer hover:bg-slate-700/80 transition-colors font-medium ${size === "small" ? "text-[10px]" : "text-xs"
          }`}
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.code} value={lang.code} className="bg-slate-900 text-white text-xs">
            {lang.name} ({lang.nativeName})
          </option>
        ))}
      </select>
    </div>
  );
}
