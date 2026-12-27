import type {BookId} from "./types";
import { Book } from "./book";

export class Library {
private books = new Map<BookId, Book>();

  add(item: Book): void{
    if (this.books.has(item.id)) {
      throw new Error(`Item already exists`);
    }
    this.books.set(item.id, item);
  }

  remove(id: BookId): void{
    const book = this.books.get(id);
    if (book === undefined) {
      throw new Error(`Book not found`);
    };
    if (book.getStatus() === "borrowed") {
      throw new Error(`Cannot remove borrowed item`);
    }
    this.books.delete(id);
  }

  listAll(): Book[] {
    return Array.from(this.books.values());
  }

  listAvailable(): Book[] {
    return Array.from(this.books.values()).filter(
      (book) => book.getStatus() === "available"
    );
  }

  borrow(bookId: BookId, personName: string): void{
    const book = this.books.get(bookId);
    if (!book) {
      throw new Error(`Book not found`);
    }
    book.markBorrowed(personName);
  }

  return(bookId: BookId): void{
    const book = this.books.get(bookId);
    if (!book) {
      throw new Error(`Book not found`);
    }
    book.markReturned();
  }

  getBookOrThrow(id: BookId): void{
    if (!id) {
      throw new Error(`Already available`);
    }
  }
}
