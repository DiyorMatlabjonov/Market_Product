import { useTranslation } from "react-i18next";

const LANGUAGES = ["ru", "uz", "en"];

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();

  const switchLanguage = (lang) => {
    i18n.changeLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  return (
    <div className="lang-switcher">
      {LANGUAGES.map((lang) => (
        <button
          key={lang}
          type="button"
          className={`lang-button ${i18n.language.startsWith(lang) ? "active" : ""}`.trim()}
          aria-pressed={i18n.language.startsWith(lang)}
          onClick={() => switchLanguage(lang)}
        >
          {lang.toUpperCase()}
        </button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
