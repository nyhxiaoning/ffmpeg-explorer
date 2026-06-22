import { writable, get } from 'svelte/store';
import en from './en.json';
import zh from './zh.json';

const translations = { en, zh };

export const locale = writable('en');

export function t(key, params = {}) {
  const currentLocale = get(locale);
  const keys = key.split('.');
  let value = translations[currentLocale];

  for (const k of keys) {
    if (value && typeof value === 'object' && k in value) {
      value = value[k];
    } else {
      return key;
    }
  }

  if (typeof value !== 'string') {
    return key;
  }

  return value.replace(/\{(\w+)\}/g, (_, paramKey) => {
    return params[paramKey] !== undefined ? params[paramKey] : `{${paramKey}}`;
  });
}

export function setLocale(newLocale) {
  if (translations[newLocale]) {
    locale.set(newLocale);
    localStorage.setItem('locale', newLocale);
  }
}

export function initLocale() {
  const saved = localStorage.getItem('locale');
  if (saved && translations[saved]) {
    locale.set(saved);
  } else {
    const browserLang = navigator.language.split('-')[0];
    if (translations[browserLang]) {
      locale.set(browserLang);
    }
  }
}
