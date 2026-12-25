# random-reads

Random words, sentences and well-known books for readers, in English, Dutch, French and Greek.
Use them as example text, placeholders or a word of the day.

No dependencies, works offline, and includes TypeScript types. Made for
[Word Bank](https://github.com/wordbank-project/word-bank).

## Install

```bash
npm install random-reads
```

The package is ESM only, so load it with `import`.

## Use

```ts
import { randomBooks, randomSentences, randomWords, SUPPORTED_LANGUAGES } from "random-reads";

randomWords("nl", 3);
// e.g. ["weemoed", "schemering", "vluchtig"]

randomSentences("fr", 1);
// e.g. ["La brume faisait de chaque arbre un inconnu."]

randomBooks("en", 1);
// e.g. [{ title: "Jane Eyre", author: "Charlotte Brontë", year: "1847" }]

SUPPORTED_LANGUAGES;
// ["en", "nl", "fr", "el"]
```

- Every call gives a new random pick, without duplicates.
- Asking for more than there is gives everything.
- A language the package doesn't have gives English.

## Add words or a language

New languages are welcome. [CONTRIBUTING.md](https://github.com/wordbank-project/random-reads/blob/main/CONTRIBUTING.md)
explains how to add one, step by step.

## License

[MIT](LICENSE)
