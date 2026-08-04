type Book = {
    id: string;
    author: string;
    title: string;
    numPages: number;
    read: boolean;
}

const library: Book[] = [];

// Adds book to the library
function addBook(lib: Book[], author: string, title: string, numPages: number, read: boolean): Book {
    const newBook: Book = {
        id: crypto.randomUUID(),
        author,
        title,
        numPages,
        read
    }
    lib.push(newBook);
    return newBook;
}

// Removes book from the library
function removeBook(lib: Book[], id: string): void {
    let index = -1;

    for (let i = 0; i < lib.length; i++) {
        if (lib[i]!.id === id) {
            index = i;
            break;
        }
    }

    if (index !== -1) {
        lib.splice(index, 1);
    }
}

// Button elements
const dialog = document.getElementById("book-modal") as HTMLDialogElement;
const openBtn = document.querySelector(".new-book") as HTMLButtonElement;
const closeBtn = document.querySelector(".close-button") as HTMLButtonElement;
const addBtn = document.querySelector(".add-button") as HTMLButtonElement;

const form = document.getElementById("book-form") as HTMLFormElement;

// Form elements
const titleInput = document.getElementById("title") as HTMLInputElement;
const authorInput = document.getElementById("author") as HTMLInputElement;
const numPagesInput = document.getElementById("number-pages") as HTMLInputElement;
const readInput = document.getElementById("read") as HTMLInputElement;

// Library containers
const librarySection = document.querySelector(".lib-section") as HTMLDivElement;
const bookGrid = document.querySelector(".book-grid") as HTMLDivElement;

// Renders the ENTIRE library from the array — single source of truth
function renderLibrary(lib: Book[]): void {
    bookGrid.innerHTML = ""; // clear existing cards before rebuilding

    lib.forEach((book) => {
        const newBook = document.createElement("div");
        newBook.classList.add("book-card");
        newBook.setAttribute("id", book.id);

        const bookTitle = document.createElement("h2");
        bookTitle.textContent = book.title;

        const authorName = document.createElement("div");
        authorName.textContent = book.author;

        const pages = document.createElement("div");
        pages.textContent = `${book.numPages} pages`;

        const readStatus = document.createElement("div");
        readStatus.textContent = book.read ? "Finished" : "Not Read";

        const actionButtons = document.createElement("div");
        actionButtons.setAttribute("class", "action-buttons");

        const removeBookBtn = document.createElement("button");
        removeBookBtn.type = "button";
        removeBookBtn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24"><path d="M6,19A2,2 0 0,0 8,21H16A2,2 0 0,0 18,19V7H6V19M8,9H16V19H8V9M15.5,4L14.5,3H9.5L8.5,4H5V6H19V4H15.5Z"/></svg>`;
        removeBookBtn.addEventListener("click", () => {
            removeBook(lib, book.id);
            renderLibrary(lib);
        });

        const updateStatus = document.createElement("button");
        updateStatus.type = "button";
        updateStatus.textContent = "Change status";
        updateStatus.addEventListener("click", () => {
            book.read = !book.read;
            renderLibrary(lib);
        });

        actionButtons.appendChild(updateStatus);
        actionButtons.appendChild(removeBookBtn);

        newBook.appendChild(bookTitle);
        newBook.appendChild(authorName);
        newBook.appendChild(pages);
        newBook.appendChild(readStatus);
        newBook.appendChild(actionButtons);

        bookGrid.appendChild(newBook);
    });
}

// Dialog open/close
openBtn.addEventListener("click", () => dialog.showModal());
closeBtn.addEventListener("click", () => {
    form.reset();
    dialog.close();
});

// Form submit — just mutate the array, then re-render
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const title = titleInput.value;
    const author = authorInput.value;
    const numPages = Number(numPagesInput.value);
    const read = readInput.value === "Yes";

    addBook(library, author, title, numPages, read);
    renderLibrary(library);

    form.reset();
    dialog.close();
});

// Initial render (in case `library` is ever pre-populated later, e.g. from localStorage)
renderLibrary(library);