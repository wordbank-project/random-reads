/** A real, published book. */
export type Book = {
    title: string;
    author: string;
    /** The year it was first published. */
    year: string;
};

/** Everything the package has in one language. */
export type Content = {
    words: string[];
    sentences: string[];
    books: Book[];
};
