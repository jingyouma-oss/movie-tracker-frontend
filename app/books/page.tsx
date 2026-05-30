"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface Book {
  id: number;
  title: string;
  author: string;
  status: string;
  rating: number | null;
}

export default function BooksPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadBooks() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books`, {
          cache: "no-store",
        });
        if (!res.ok) {
          throw new Error("Failed to fetch books");
        }
        const data: Book[] = await res.json();
        setBooks(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    loadBooks();
  }, []);

  if (loading) {
    return <p className="text-sm text-stone-600">Loading books...</p>;
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Error loading books: {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
            Library
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">My Books</h1>
        </div>
        <Link
          href="/books/new"
          className="inline-flex rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
        >
          Add Book
        </Link>
      </div>

      {books.length === 0 ? (
        <div className="mt-8 rounded-3xl bg-white p-10 text-center shadow-sm ring-1 ring-stone-200">
          <h2 className="text-xl font-semibold text-stone-900">No books yet</h2>
          <p className="mt-2 text-stone-600">
            Start your reading tracker by adding your first book.
          </p>
          <Link
            href="/books/new"
            className="mt-6 inline-flex rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold transition hover:border-emerald-500 hover:text-emerald-700"
          >
            Add the first book
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {books.map((book) => (
            <article
              key={book.id}
              className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200"
            >
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-500">
                {book.status.replaceAll("_", " ")}
              </p>
              <h2 className="mt-3 text-xl font-semibold text-stone-900">
                {book.title}
              </h2>
              <p className="mt-1 text-sm text-stone-600">by {book.author}</p>
              <p className="mt-4 text-sm text-stone-600">
                Rating: {book.rating ?? "Not rated yet"}
              </p>
              <Link
                href={`/books/${book.id}`}
                className="mt-6 inline-flex rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-emerald-500 hover:text-emerald-700"
              >
                View Details
              </Link>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
