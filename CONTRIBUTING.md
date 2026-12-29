# Contributing to random-reads

Thanks for helping out! New languages are the most useful thing you can add.

- **Found a mistake?** [Open an issue](https://github.com/wordbank-project/random-reads/issues/new), or fix it in a pull request.
- **Adding a language?** Check the [open issues](https://github.com/wordbank-project/random-reads/issues) to see if someone is already working on it. If not, [open one](https://github.com/wordbank-project/random-reads/issues/new?title=Add%20%5Blanguage%5D) with the name of the language, and you can start right away.

## Setup

You need Git and the latest LTS version of [Node.js](https://nodejs.org).

1. Fork the repository and clone your fork.
2. Run `npm install`.
3. Create a branch: `git switch -c feat/add-german`.

## Add a language

These steps use German (`de`) as the example. Use the two-letter [ISO 639 code](https://en.wikipedia.org/wiki/List_of_ISO_639_language_codes) of your language.

### 1. Add the content

Create `src/content/de.ts`:

```ts
import type { Content } from "../types.js";

/** The German words, sentences and books. */
export const de: Content = {
    words: [
        "flüstern",
        "Sehnsucht",
    ],
    sentences: [
        "Der Regen erzählte dem Fenster eine Geschichte.",
    ],
    books: [
        { title: "Der Prozess", author: "Franz Kafka", year: "1925" },
    ],
};
```

A small start is fine. You or someone else can always add more later.

| | At least | What fits |
| --- | --- | --- |
| **Words** | 50 | Beautiful, precise or unusual words. No names or offensive words. |
| **Sentences** | 10 | Short sentences that paint a picture, up to 120 characters. |
| **Books** | 15 | Well-known books, written in the language or translated. |

- **Words:** one word per entry, without spaces. Use lowercase, unless the language always writes the word with a capital, like German nouns. Sort them alphabetically.
- **Sentences:** write them yourself. Don't copy them from books, songs or websites, and don't just translate the English ones word for word.
- **Books:** use the title as it's known in the language, and the year the book was **first** published, not the year of a translation or later edition. The year has four digits.
- Don't add anything twice.

You can use AI for a first draft, but **read every line yourself** before you send it.

### 2. Register the language

In `src/index.ts`, import the file and add it to the end of `CONTENT`:

```ts
import { de } from "./content/de.js";

const CONTENT = new Map<string, Content>([
    ["en", en],
    ["nl", nl],
    ["fr", fr],
    ["de", de],
]);
```

### 3. Update the test and the texts

- `tests/index.test.ts`: add `"de"` to the end of the list in the first test.
- `README.md`: add the language to the introduction and to the `SUPPORTED_LANGUAGES` example.
- `package.json`: add it to `description` and `keywords`. Leave `version` as it is.

### 4. Check your work

```bash
npm run format
npm run verify
```

`verify` checks the formatting, lint and types, and runs the tests.

Then run this script. It looks up all the words in an online dictionary and lists the ones it can't find, which helps you spot typos.

```bash
DICT_API_URL=https://api.wiktapi.dev npm run check-words
```

An error at the end usually just means that some words weren't found.

Only the line of your own language matters. Check the spelling of the words it lists as missing, and replace the ones that aren't real words. If a word is correct but missing, you can keep it. Mention it in your pull request.

This dictionary doesn't have every language. If its [list of languages](https://api.wiktapi.dev/v1/editions) doesn't include yours, all your words are reported as missing. Skip this check then, and say so in your pull request.

## Improve a language

Edit its file in `src/content/` and follow the same rules. Then run the checks from step 4.

## Open a pull request

1. Commit with a [Conventional Commits](https://www.conventionalcommits.org) message, such as `feat: add German` or `fix(nl): correct a book year`.
2. Push your branch, for example `feat/add-german` or `fix/nl-book-year`, and open a pull request to `main`.
3. In the description, tell us how well you know the language. Any level is welcome! Also list the words you kept that `check-words` couldn't find.

After it's merged, we publish a new version on npm. [Word Bank](https://github.com/wordbank-project/word-bank) uses the new language once the app updates to that version.

## Changing the code

- The package has no dependencies and also runs in browsers and React Native, so don't use Node.js features in `src/`, e.g. `fs`, `path` or `process.env`.
- Add a [TSDoc](https://tsdoc.org/) comment to exported functions, with `@param` and `@returns` in `src/`. Use braces around every `if`, `for` and `while` body.
- If you change what a function does, update the tests and `README.md`.

## License

By contributing, you agree that your work is released under the project's [MIT License](./LICENSE).
