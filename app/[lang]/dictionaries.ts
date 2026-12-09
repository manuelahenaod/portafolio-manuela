import type es from "../../dictionaries/es.json";

const dictionaries = {
  es: () => import("../../dictionaries/es.json").then((m) => m.default),
  en: () =>
    import("../../dictionaries/en.json").then((m) => m.default as Dictionary),
};

export type Locale = keyof typeof dictionaries;

/** Tipo del diccionario: es.json es la fuente de verdad; en.json debe tener la misma forma. */
export type Dictionary = typeof es;

export const hasLocale = (locale: string): locale is Locale =>
  locale in dictionaries;

export const getDictionary = async (locale: Locale): Promise<Dictionary> =>
  dictionaries[locale]();
