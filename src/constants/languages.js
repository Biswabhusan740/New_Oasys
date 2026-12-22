/**
 * Supported Indian Languages for Sarvam AI Speech-to-Text Recognition
 * Includes "auto" for Automatic Language Detection (language_code = "unknown")
 * Odia uses exact Sarvam code "od-IN"
 */
export const LANGUAGES = [
  {
    code: "auto",
    name: "Auto Detect",
    nativeName: "Auto",
  },
  {
    code: "od-IN",
    name: "Odia",
    nativeName: "ଓଡ଼ିଆ",
  },
  {
    code: "hi-IN",
    name: "Hindi",
    nativeName: "हिन्दी",
  },
  {
    code: "en-IN",
    name: "English",
    nativeName: "English",
  },
  {
    code: "ta-IN",
    name: "Tamil",
    nativeName: "தமிழ்",
  },
  {
    code: "bn-IN",
    name: "Bengali",
    nativeName: "বাংলা",
  },
  {
    code: "te-IN",
    name: "Telugu",
    nativeName: "తెలుగు",
  },
  {
    code: "mr-IN",
    name: "Marathi",
    nativeName: "मराठी",
  },
  {
    code: "gu-IN",
    name: "Gujarati",
    nativeName: "ગુજરાતી",
  },
  {
    code: "kn-IN",
    name: "Kannada",
    nativeName: "ಕನ್ನಡ",
  },
  {
    code: "ml-IN",
    name: "Malayalam",
    nativeName: "മലയാളം",
  },
  {
    code: "pa-IN",
    name: "Punjabi",
    nativeName: "ਪੰਜਾਬੀ",
  },
  {
    code: "as-IN",
    name: "Assamese",
    nativeName: "অসমীয়া",
  },
  {
    code: "ur-IN",
    name: "Urdu",
    nativeName: "اردو",
  },
  {
    code: "sa-IN",
    name: "Sanskrit",
    nativeName: "संस्कृतम्",
  },
];

export const SPEECH_LANGUAGE_MAP = {
  auto: "Auto Detect",
  "od-IN": "Odia",
  "hi-IN": "Hindi",
  "en-IN": "English",
  "ta-IN": "Tamil",
  "bn-IN": "Bengali",
  "te-IN": "Telugu",
  "mr-IN": "Marathi",
  "gu-IN": "Gujarati",
  "kn-IN": "Kannada",
  "ml-IN": "Malayalam",
  "pa-IN": "Punjabi",
  "as-IN": "Assamese",
  "ur-IN": "Urdu",
  "sa-IN": "Sanskrit",
};
