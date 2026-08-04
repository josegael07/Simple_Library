# The Library 📚

A simple, local library tracker built as part of [The Odin Project](https://www.theodinproject.com/) curriculum. Add books to your collection, mark them as read/unread, and remove them — all rendered dynamically from a single array of book objects.

## Features

- **Add books** via a modal form (title, author, page count, read status)
- **Toggle read status** for any book with one click
- **Remove books** from the library
- **Dynamic rendering** — the entire book grid is redrawn from the underlying array on every change, so the UI always reflects the current state
- **Responsive layout** — book cards center themselves and wrap naturally as the collection grows, using `flex-wrap` + `justify-content: center`
- **Fluid typography and spacing** throughout via `clamp()`, so the UI scales smoothly across screen sizes without breakpoints

## Tech Stack

- **TypeScript** — typed `Book` model, DOM manipulation, no external libraries or frameworks
- **HTML5** — native `<dialog>` element for the "Add Book" modal
- **CSS3** — Flexbox layout, `clamp()` for fluid sizing, no CSS framework

## Project Structure

```
.
├── index.html      # Page structure, modal form, book grid container
├── index.ts         # Book type, CRUD logic, and rendering
├── style.css       # Layout, theming, responsive sizing
└── README.md
```

## How It Works

The app follows a **single source of truth** pattern:

1. All books live in one `library: Book[]` array.
2. `addBook()` and `removeBook()` mutate that array.
3. `renderLibrary()` clears the book grid and rebuilds it by looping through the array, so the DOM never has to be manually kept in sync — every user action just updates the array and triggers a re-render.

```typescript
type Book = {
    id: string;
    author: string;
    title: string;
    numPages: number;
    read: boolean;
}
```

## Getting Started

1. Clone the repo
2. Compile the TypeScript file:
   ```bash
   tsc index.ts
   ```
3. Open `index.html` in your browser (no build tools or server required)

## Design Notes

The color palette is a warm, "old library" aesthetic:

| Color | Hex | Role |
|---|---|---|
| Dark brown | `#4A3728` | Header background |
| Cream | `#F7F3EB` | Page background |
| Sage green | `#4F7A5A` | Primary buttons |
| Dusty blue | `rgb(91, 124, 140)` | Book card background |

## Possible Future Improvements

- Persist library data with `localStorage`
- Edit existing book details
- Sort/filter books (by author, read status, etc.)
- Form validation feedback (e.g. duplicate titles)
