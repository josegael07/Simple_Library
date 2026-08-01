const library = [];
function addBook(lib, author, title, numPages, read) {
    const newBook = {
        id: crypto.randomUUID(),
        author,
        title,
        numPages,
        read
    };
    lib.push(newBook);
}
addBook(library, "author1", "One", 100, false);
addBook(library, "author2", "Two", 200, false);
addBook(library, "author3", "Three", 300, false);
addBook(library, "author4", "Four", 400, false);
library.forEach((book) => {
    console.log(book.title);
});
export {};
//# sourceMappingURL=index.js.map