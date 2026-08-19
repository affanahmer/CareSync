import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

const resources = {
  en: {
    translation: {
      "Dashboard": "Dashboard",
      "My Appointments": "My Appointments",
      "Patients": "Patients",
      "Prescriptions": "Prescriptions",
      "Inventory": "Inventory",
      "Dispense Queue": "Dispense Queue",
      "Settings": "Settings",
      "Logout": "Logout",
      "Search": "Search...",
    }
  },
  ur: {
    translation: {
      "Dashboard": "ڈیش بورڈ",
      "My Appointments": "میری اپائنٹمنٹس",
      "Patients": "مریض",
      "Prescriptions": "نسخے",
      "Inventory": "ذخیرہ",
      "Dispense Queue": "ڈسپنس قطار",
      "Settings": "ترتیبات",
      "Logout": "لاگ آؤٹ",
      "Search": "تلاش کریں...",
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false, 
    }
  });

export default i18n;
