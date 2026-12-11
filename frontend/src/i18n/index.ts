import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { getLocales } from "expo-localization";
import { pl } from "./pl";
import { en } from "./en";

// Polish by default; English only when the phone is set to English.
i18n.use(initReactI18next).init({
  resources: { pl: { translation: pl }, en: { translation: en } },
  lng: getLocales()[0]?.languageCode === "en" ? "en" : "pl",
  fallbackLng: "pl",
  interpolation: { escapeValue: false },
});

export default i18n;
