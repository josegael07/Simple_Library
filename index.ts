type Book = { 
    id: string;
    author: string; 
    title: string; 
    numPages: number | string; 
    read: boolean; 
}

const library : Book[] = []; 

function addBook(lib: Book[],author: string, title: string, numPages: number | string, read: boolean) : void {
     const newBook : Book = { 
        id: crypto.randomUUID(), 
        author,
        title, 
        numPages, 
        read 
    } 
    lib.push(newBook); 
} 

addBook(library, "author1", "One", 100, false);
addBook(library, "author2", "Two", 200, false);
addBook(library, "author3", "Three", 300, false);
addBook(library, "author4", "Four", 400, false);

library.forEach((book) => {
    console.log(book.title);
});