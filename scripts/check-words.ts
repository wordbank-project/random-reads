// Looks up every word in the Word Bank dictionary and lists the ones it doesn't have.
// Run with `npm run check-words`. Set DICT_API_URL to use another server.
import { SUPPORTED_LANGUAGES, randomWords } from "../src/index.js";

const API_URL = process.env.DICT_API_URL ?? "https://dict.wordbankapp.com";
const PARALLEL_REQUESTS = 4;

/**
 * Checks whether the dictionary has a definition for a word.
 *
 * @param word - The word to look up.
 * @param language - The language code to look it up in.
 * @returns `true` when there is at least one definition.
 * @throws Error on any response other than a found or missing word.
 */
async function hasDefinition(word: string, language: string): Promise<boolean> {
    const url = `${API_URL}/v1/${language}/word/${encodeURIComponent(word)}/definitions?lang=${language}`;
    const res = await fetch(url);
    if (res.status === 404) {
        return false;
    }
    if (!res.ok) {
        throw new Error(`${res.status} for ${url}`);
    }
    const data = (await res.json()) as { definitions?: { senses?: { glosses?: string[] }[] }[] };
    return (data.definitions ?? []).some((definition) =>
        (definition.senses ?? []).some((sense) => (sense.glosses?.length ?? 0) > 0),
    );
}

// Check every word in the Word Bank dictionary for each language.
for (const language of SUPPORTED_LANGUAGES) {
    const words = randomWords(language, Infinity);
    const missing: string[] = [];
    for (let i = 0; i < words.length; i += PARALLEL_REQUESTS) {
        const batch = words.slice(i, i + PARALLEL_REQUESTS);
        const found = await Promise.all(batch.map((word) => hasDefinition(word, language)));
        missing.push(...batch.filter((_, index) => !found[index]));
    }
    console.log(`${language}: ${words.length} words, ${missing.length} missing ${missing.sort().join(", ")}`);
    if (missing.length > 0) {
        process.exitCode = 1;
    }
}
