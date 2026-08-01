const library = [];
function addBookToLibrary(author, title, numPages, read) {
    const newBook = {
        id: crypto.randomUUID(),
        author,
        title,
        numPages,
        read
    };
    library.push(newBook);
}
console.log("hi");
export {};
//# sourceMappingURL=index.js.map