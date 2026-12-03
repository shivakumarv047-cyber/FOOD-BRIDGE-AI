import React, { useState, useRef, useEffect, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown, Globe } from "lucide-react";

interface LanguageOption {
  code: string;
  label: string;
}

const languages: LanguageOption[] = [
  { code: "en", label: "English" },
  { code: "te", label: "\u0C24\u0C46\u0C32\u0C41\u0C17\u0C41" },
  { code: "ta", label: "\u0BA4\u0BAE\u0BBF\u0BB4\u0BCD" },
  { code: "hi", label: "\u0939\u093F\u0928\u094D\u0926\u0940" },
];

const LanguageSwitcher: React.FC = () => {
  const { i18n } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  const handleSelect = useCallback(
    (code: string) => {
      i18n.changeLanguage(code);
      localStorage.setItem("foodbridge-lang", code);
      document.documentElement.lang = code;
      setIsOpen(false);
      setFocusedIndex(-1);
    },
    [i18n]
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      switch (e.key) {
        case "ArrowDown": {
          e.preventDefault();
          if (!isOpen) {
            setIsOpen(true);
            setFocusedIndex(0);
          } else {
            setFocusedIndex((prev) =>
              prev < languages.length - 1 ? prev + 1 : 0
            );
          }
          break;
        }
        case "ArrowUp": {
          e.preventDefault();
          if (isOpen) {
            setFocusedIndex((prev) =>
              prev > 0 ? prev - 1 : languages.length - 1
            );
          }
          break;
        }
        case "Enter":
        case " ": {
          e.preventDefault();
          if (isOpen && focusedIndex >= 0) {
            handleSelect(languages[focusedIndex].code);
          } else {
            setIsOpen((prev) => !prev);
            if (!isOpen) {
              setFocusedIndex(0);
            }
          }
          break;
        }
        case "Escape": {
          e.preventDefault();
          setIsOpen(false);
          setFocusedIndex(-1);
          break;
        }
        case "Tab": {
          setIsOpen(false);
          setFocusedIndex(-1);
          break;
        }
        default:
          break;
      }
    },
    [isOpen, focusedIndex, handleSelect]
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
        setFocusedIndex(-1);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    if (isOpen && focusedIndex >= 0 && listRef.current) {
      const items = listRef.current.querySelectorAll("li");
      items[focusedIndex]?.scrollIntoView({ block: "nearest" });
    }
  }, [focusedIndex, isOpen]);

  return (
    <div ref={containerRef} className="relative" onKeyDown={handleKeyDown}>
      <button
        type="button"
        onClick={() => {
          setIsOpen((prev) => !prev);
          if (!isOpen) setFocusedIndex(0);
        }}
        className="flex items-center gap-1.5 rounded border border-charcoal-200 bg-surface-raised px-3 py-1.5 text-sm font-medium text-charcoal-700 shadow-sm hover:border-primary-300 hover:bg-surface-sunken/70 transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Select language"
        style={{ borderRadius: "5px" }}
      >
        <Globe className="h-3.5 w-3.5 text-primary" />
        <span>{currentLanguage.label}</span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-charcoal-400 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>

      {isOpen && (
        <ul
          ref={listRef}
          role="listbox"
          aria-label="Available languages"
          className="absolute right-0 z-50 mt-1.5 w-40 overflow-hidden border border-charcoal-200 bg-surface-raised py-1 shadow-modal"
          style={{ borderRadius: "6px" }}
        >
          {languages.map((lang, index) => (
            <li
              key={lang.code}
              role="option"
              aria-selected={lang.code === i18n.language}
              onClick={() => handleSelect(lang.code)}
              className={`cursor-pointer border-l-2 px-3 py-2 text-sm transition-colors ${
                lang.code === i18n.language
                  ? "border-primary bg-primary-50 font-semibold text-primary-800"
                  : "border-transparent text-charcoal-700 hover:bg-surface-sunken"
              } ${focusedIndex === index ? "bg-surface-sunken" : ""}`}
            >
              {lang.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default LanguageSwitcher;
