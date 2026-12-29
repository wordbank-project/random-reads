import { en } from "./content/en.js";
import { el } from "./content/el.js";
import { fr } from "./content/fr.js";
import { nl } from "./content/nl.js";

import { pick } from "./pick.js";

import type { Book, Content } from "./types.js";

export type { Book } from "./types.js";

const CONTENT = new Map<string, Content>([
    ["en", en],
    ["nl", nl],
    ["fr", fr],
    ["el", el],
]);

/** The codes of the languages this package has. */
export const SUPPORTED_LANGUAGES: string[] = [...CONTENT.keys()];

/**
 * Looks up the content for a language.
 *
 * @param language - The ISO 639 language code.
 * @returns The content in that language, or in English when the package doesn't have it.
 */
function lookUpContentFor(language: string): Content {
    return CONTENT.get(language) ?? en;
}

/**
 * Picks random words that a reader might want to save.
 *
 * @param language - The ISO 639 language code. Languages the package doesn't have give English.
 * @param count - How many words to pick.
 * @returns The words, without duplicates. In lowercase, except where the language uses a capital.
 *
 * @example
 * ```ts
 * randomWords("nl", 3); // e.g. ["weemoed", "schemering", "vluchtig"]
 * ```
 */
export function randomWords(language: string, count: number): string[] {
    return pick(lookUpContentFor(language).words, count);
}

/**
 * Picks random example sentences.
 *
 * @param language - The ISO 639 language code. Languages the package doesn't have give English.
 * @param count - How many sentences to pick.
 * @returns The sentences, without duplicates.
 */
export function randomSentences(language: string, count: number): string[] {
    return pick(lookUpContentFor(language).sentences, count);
}

/**
 * Picks random well-known books.
 *
 * @param language - The ISO 639 language code. Languages the package doesn't have give English.
 * @param count - How many books to pick.
 * @returns The books as new objects, without duplicates.
 */
export function randomBooks(language: string, count: number): Book[] {
    return pick(lookUpContentFor(language).books, count).map((book) => ({ ...book }));
}
