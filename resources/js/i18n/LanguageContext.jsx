import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { TRANSLATIONS } from './translations';

const STORAGE_KEY = 'toko_online_lang';

const LanguageContext = createContext(null);

function resolveInitialLanguage() {
    try {
        const params = new URLSearchParams(window.location.search);
        const queryLang = params.get('lang');
        if (queryLang === 'id' || queryLang === 'en') {
            return queryLang;
        }
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'id' || saved === 'en') {
            return saved;
        }
    } catch {
        // Abaikan jika browser memblokir storage
    }
    return 'id';
}

function getNestedValue(obj, path) {
    return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : undefined), obj);
}

/**
 * Provider bahasa global (IND <-> ING) dengan persistensi localStorage dan sinkronisasi <html lang>.
 */
export function LanguageProvider({ children }) {
    const [lang, setLangState] = useState(resolveInitialLanguage);

    const setLang = useCallback((nextLang) => {
        const normalized = nextLang === 'en' ? 'en' : 'id';
        setLangState(normalized);
        try {
            localStorage.setItem(STORAGE_KEY, normalized);
        } catch {
            // Abaikan error storage
        }
    }, []);

    const toggleLang = useCallback(() => {
        setLang(lang === 'id' ? 'en' : 'id');
    }, [lang, setLang]);

    useEffect(() => {
        const dict = TRANSLATIONS[lang] || TRANSLATIONS.id;
        document.documentElement.lang = lang;
        if (dict?.meta?.pageTitle) {
            document.title = dict.meta.pageTitle;
        }
    }, [lang]);

    const t = useCallback(
        (key, vars = {}) => {
            const dict = TRANSLATIONS[lang] || TRANSLATIONS.id;
            const fallbackDict = TRANSLATIONS.id;
            let value = getNestedValue(dict, key);
            if (value === undefined) {
                value = getNestedValue(fallbackDict, key);
            }
            if (typeof value !== 'string') {
                return value !== undefined ? value : key;
            }
            return value.replace(/\{(\w+)\}/g, (_, token) =>
                vars[token] !== undefined ? String(vars[token]) : `{${token}}`
            );
        },
        [lang]
    );

    const dictionary = TRANSLATIONS[lang] || TRANSLATIONS.id;

    return (
        <LanguageContext.Provider value={{ lang, setLang, toggleLang, t, dictionary }}>
            {children}
        </LanguageContext.Provider>
    );
}

/**
 * Hook untuk mengakses bahasa aktif dan fungsi terjemahan `t`.
 */
export function useLanguage() {
    const context = useContext(LanguageContext);
    if (!context) {
        throw new Error('useLanguage must be used within a LanguageProvider');
    }
    return context;
}
