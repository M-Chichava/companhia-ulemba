export type Language = 'pt' | 'en';

/** A value provided in every supported language. */
export type Localized<T = string> = Record<Language, T>;
