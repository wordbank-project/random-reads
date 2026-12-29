import assert from "node:assert/strict";
import { test } from "node:test";

import { SUPPORTED_LANGUAGES, randomBooks, randomSentences, randomWords } from "../src/index.js";

test("has the expected languages", () => {
    assert.deepEqual(SUPPORTED_LANGUAGES, ["en", "nl", "fr", "el"]);
});

for (const language of SUPPORTED_LANGUAGES) {
    test(`${language}: the content is complete and has no duplicates`, () => {
        const words = randomWords(language, Infinity);
        const sentences = randomSentences(language, Infinity);
        const books = randomBooks(language, Infinity);

        assert.ok(words.length >= 50, `only ${words.length} words, at least 50 needed`);
        assert.ok(sentences.length >= 10, `only ${sentences.length} sentences, at least 10 needed`);
        assert.ok(books.length >= 15, `only ${books.length} books, at least 15 needed`);
        assert.equal(new Set(words).size, words.length);
        assert.equal(new Set(sentences).size, sentences.length);
        assert.equal(new Set(books.map((book) => book.title)).size, books.length);

        for (const word of words) {
            // One word in any script: letters, with ' or - allowed after the first one.
            assert.match(word, /^\p{L}[\p{L}\p{M}'’-]*$/u);
        }
        for (const sentence of sentences) {
            // Starts with a capital, if the script has those, and ends with punctuation.
            assert.match(sentence, /^\P{Ll}.*\p{P}$/u);
            assert.ok(sentence.length <= 120, `longer than 120 characters: ${sentence}`);
        }
        for (const book of books) {
            assert.ok(book.title && book.author);
            assert.match(book.year, /^\d{4}$/);
        }
    });
}

test("gives the requested number of items", () => {
    assert.equal(randomWords("nl", 5).length, 5);
    assert.equal(randomSentences("fr", 3).length, 3);
    assert.equal(randomBooks("en", 4).length, 4);
});

test("gives nothing for zero, a negative number or NaN", () => {
    assert.deepEqual(randomWords("en", 0), []);
    assert.deepEqual(randomWords("en", -1), []);
    assert.deepEqual(randomWords("en", NaN), []);
});

test("gives English for a language it doesn't have", () => {
    const english = new Set(randomWords("en", Infinity));
    assert.ok(randomWords("xx", 20).every((word) => english.has(word)));
});

test("gives a different order each time", () => {
    assert.notDeepEqual(randomWords("en", Infinity), randomWords("en", Infinity));
});

test("changing a result doesn't change the package's own content", () => {
    for (const book of randomBooks("en", Infinity)) {
        book.title = "changed";
    }
    assert.ok(randomBooks("en", Infinity).every((book) => book.title !== "changed"));
});
