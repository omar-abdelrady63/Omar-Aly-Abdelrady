"use client";

import { useEffect, useSyncExternalStore } from "react";
import { translations } from "@/data/translations";
import { measureChapterAnchors, scrollWorldState } from "@/lib/scroll-world";

export type Locale = "en" | "ar";
export type Theme = "dark" | "light";

export const LOCALE_STORAGE_KEY = "portfolio-locale";
export const THEME_STORAGE_KEY = "portfolio-theme";

interface PreferencesSnapshot {
  locale: Locale;
  theme: Theme;
}

let snapshot: PreferencesSnapshot = {
  locale: "en",
  theme: "dark",
};

const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): PreferencesSnapshot {
  return snapshot;
}

const SERVER_SNAPSHOT: PreferencesSnapshot = {
  locale: "en",
  theme: "dark",
};

function getServerSnapshot(): PreferencesSnapshot {
  return SERVER_SNAPSHOT;
}

export function applyDomPreferences(locale: Locale, theme: Theme) {
  if (typeof document === "undefined") return;

  const root = document.documentElement;
  const isRtl = locale === "ar";

  root.lang = locale;
  root.dir = isRtl ? "rtl" : "ltr";
  root.classList.toggle("dark", theme === "dark");

  const t = translations[locale];
  const pathname =
    typeof window !== "undefined" ? window.location.pathname : "/";
  const isCompatibilityPage = pathname.startsWith("/compatibility");
  const isPlayPage = pathname.startsWith("/play");
  document.title = isCompatibilityPage
    ? locale === "ar"
      ? `تحليل التوافق | ${t.profile.name}`
      : `Compatibility Check | ${t.profile.name}`
    : isPlayPage
      ? locale === "ar"
        ? `انطلاقة الكسلان الفضائي | ${t.profile.name}`
        : `Zero-G Sloth Dash | ${t.profile.name}`
      : `${t.profile.name} | ${t.profile.role}`;

  const themeMeta = document.querySelector<HTMLMetaElement>(
    'meta[name="theme-color"]'
  );
  if (themeMeta) {
    themeMeta.content = theme === "light" ? "#F8FAFC" : "#06090F";
  }

  scrollWorldState.theme = theme;
  scrollWorldState.isRtl = isRtl;
}

export function setLocale(nextLocale: Locale) {
  if (snapshot.locale === nextLocale) return;
  snapshot = { ...snapshot, locale: nextLocale };
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, nextLocale);
  } catch {
  }
  applyDomPreferences(snapshot.locale, snapshot.theme);
  requestAnimationFrame(() => measureChapterAnchors());
  emitChange();
}

export function setTheme(nextTheme: Theme) {
  if (snapshot.theme === nextTheme) return;
  snapshot = { ...snapshot, theme: nextTheme };
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
  } catch {
  }
  applyDomPreferences(snapshot.locale, snapshot.theme);
  emitChange();
}

export function toggleLocale() {
  setLocale(snapshot.locale === "en" ? "ar" : "en");
}

export function toggleTheme() {
  setTheme(snapshot.theme === "dark" ? "light" : "dark");
}

export function usePreferences() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return {
    locale: state.locale,
    theme: state.theme,
    setLocale,
    setTheme,
    toggleLocale,
    toggleTheme,
  };
}

// هنا بنحفظ اللغة والثيم في المتصفح عشان تلاقي الموقع زي ما سبته
export function PreferencesSync() {
  useEffect(() => {
    let storedLocale: Locale = "en";
    let storedTheme: Theme = "dark";

    try {
      const rawLocale = window.localStorage.getItem(LOCALE_STORAGE_KEY);
      if (rawLocale === "ar" || rawLocale === "en") {
        storedLocale = rawLocale;
      }
      const rawTheme = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (rawTheme === "light" || rawTheme === "dark") {
        storedTheme = rawTheme;
      }
    } catch {
      // لو المتصفح قافل الـ localStorage بنطنش وبنكمل عادي
    }

    const localeChanged = snapshot.locale !== storedLocale;
    snapshot = { locale: storedLocale, theme: storedTheme };
    applyDomPreferences(storedLocale, storedTheme);
    if (localeChanged) {
      requestAnimationFrame(() => measureChapterAnchors());
    }
    emitChange();
  }, []);

  return null;
}
