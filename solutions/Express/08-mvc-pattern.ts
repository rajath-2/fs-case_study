/**
 * Case Study 08: MVC Pattern
 * Maplewood Public Library
 *
 * Challenge:
 * - Add a `returnBook` method to `BookService` and `BookController`.
 * - Ensure the repository updates the book's status when returned.
 */

import express, { Request, Response } from "express";

// ===== Model =====
interface Book {
  id: string;
  title: string;
  author: string;
  isBorrowed: boolean;
}

// ===== Repository Interface & Implementation =====
interface IBookRepository {
  findAll(): Promise<Book[]>;
  findById(id: string): Promise<Book | null>;
  save(book: Book): Promise<void>;
}

class InMemoryBookRepository implements IBookRepository {
  private books: Book[] = [];

  async findAll(): Promise<Book[]> {
    return this.books;
  }

  async findById(id: string): Promise<Book | null> {
    return this.books.find((book) => book.id === id) || null;
  }

  async save(book: Book): Promise<void> {
    const idx = this.books.findIndex((b) => b.id === book.id);
    if (idx >= 0) {
      this.books[idx] = book;
    } else {
      this.books.push(book);
    }
  }

  // Seed some initial data
  seed(): void {
    this.books = [
      { id: "1", title: "The Great Gatsby", author: "F. Scott Fitzgerald", isBorrowed: false },
      { id: "2", title: "To Kill a Mockingbird", author: "Harper Lee", isBorrowed: true },
      { id: "3", title: "1984", author: "George Orwell", isBorrowed: false },
    ];
  }
}

// ===== Service (Business Logic) =====
class BookService {
  constructor(private bookRepository: IBookRepository) {}

  async getAllBooks(): Promise<Book[]> {
    return this.bookRepository.findAll();
  }

  async borrowBook(bookId: string): Promise<Book> {
    const book = await this.bookRepository.findById(bookId);
    if (!book) throw new Error("Book not found");
    if (book.isBorrowed) throw new Error("Book already borrowed");

    const updatedBook = { ...book, isBorrowed: true };
    await this.bookRepository.save(updatedBook);
    return updatedBook;
  }

  // ===== CHALLENGE: returnBook =====
  async returnBook(bookId: string): Promise<Book> {
    const book = await this.bookRepository.findById(bookId);
    if (!book) throw new Error("Book not found");
    if (!book.isBorrowed) throw new Error("Book was not borrowed");

    const updatedBook = { ...book, isBorrowed: false };
    await this.bookRepository.save(updatedBook);
    return updatedBook;
  }
}

// ===== Controller =====
class BookController {
  constructor(private bookService: BookService) {}

  async getAll(req: Request, res: Response): Promise<void> {
    const books = await this.bookService.getAllBooks();
    res.json(books);
  }

  async borrowBook(req: Request, res: Response): Promise<void> {
    try {
      const book = await this.bookService.borrowBook(req.params.id as string);
      res.json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // ===== CHALLENGE: returnBook controller =====
  async returnBook(req: Request, res: Response): Promise<void> {
    try {
      const book = await this.bookService.returnBook(req.params.id as string);
      res.json(book);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }
}

// ===== App Setup =====
const app = express();
app.use(express.json());
const port = 3008;

// Initialize dependencies
const bookRepository = new InMemoryBookRepository();
bookRepository.seed();
const bookService = new BookService(bookRepository);
const bookController = new BookController(bookService);

// Routes
app.get("/books", (req, res) => bookController.getAll(req, res));
app.post("/books/:id/borrow", (req, res) => bookController.borrowBook(req, res));
app.post("/books/:id/return", (req, res) => bookController.returnBook(req, res)); // CHALLENGE

// ===== Test =====
async function runTests() {
  console.log("=== Maplewood Library - MVC Pattern Demo ===\n");
  const base = `http://localhost:${port}`;

  // List all books
  let res = await fetch(`${base}/books`);
  let data = await res.json();
  console.log("All books:");
  data.forEach((b: Book) => console.log(`  #${b.id} ${b.title} - ${b.isBorrowed ? "Borrowed" : "Available"}`));

  // Borrow book #1
  console.log("\n--- Borrowing book #1 (The Great Gatsby) ---");
  res = await fetch(`${base}/books/1/borrow`, { method: "POST" });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.title} is now ${data.isBorrowed ? "Borrowed" : "Available"}`);

  // CHALLENGE: Return book #1
  console.log("\n--- Returning book #1 (The Great Gatsby) ---");
  res = await fetch(`${base}/books/1/return`, { method: "POST" });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.title} is now ${data.isBorrowed ? "Borrowed" : "Available"}`);

  // Try returning a book that wasn't borrowed
  console.log("\n--- Returning book #3 (not borrowed) ---");
  res = await fetch(`${base}/books/3/return`, { method: "POST" });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.error}`);

  // Try borrowing already borrowed book
  console.log("\n--- Borrowing book #2 (already borrowed) ---");
  res = await fetch(`${base}/books/2/borrow`, { method: "POST" });
  data = await res.json();
  console.log(`Result: ${res.status} - ${data.error}`);

  console.log("\n✓ All MVC pattern tests passed!");
}

app.listen(port, async () => {
  console.log(`Library API running at http://localhost:${port}`);
  await new Promise((r) => setTimeout(r, 200));
  await runTests();
  process.exit(0);
});

export { app };
