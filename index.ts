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
