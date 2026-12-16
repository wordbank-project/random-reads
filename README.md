# random-reads

Random words, sentences and well-known books for readers, in English, Dutch and French.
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
// ["en", "nl", "fr"]
```

- Every call gives a new random pick, without duplicates.
- Asking for more than there is gives everything.
- A language the package doesn't have gives English.

## Add words or a language

The content is in `src/content/`, one file per language. For a new language, add a file there,
add it to `CONTENT` in `src/index.ts`, and add its code to the first test.

```bash
npm install
npm test              # checks the functions and the content
npm run lint
npm run typecheck
npm run check-words   # looks every word up in the Word Bank dictionary
```

`check-words` uses `https://dict.wordbankapp.com`. Set `DICT_API_URL` to use another
[WiktAPI](https://github.com/wordbank-project/wiktapi.dev) server.

## License

[MIT](LICENSE)
