"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Book {
  id: number;
  title: string;
  author: string;
  status: string;
  rating: number | null;
}

export default function BookDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);

  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionState, setActionState] = useState<string | null>(null);

  useEffect(() => {
    async function loadBook() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${id}`, {
          cache: "no-store",
        });
        if (!res.ok) {
          throw new Error("Failed to fetch book details");
        }
        const data: Book = await res.json();
        setBook(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    if (!Number.isNaN(id)) {
      loadBook();
    }
  }, [id]);

  async function markAsRead() {
    if (!book) return;
    setActionState("Updating...");
    setError(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${book.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "read",
          rating: book.rating ?? 5,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update book");
      }

      const updated: Book = await res.json();
      setBook(updated);
      setActionState("Updated successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setActionState(null);
    }
  }

  async function deleteBook() {
    if (!book) return;
    setActionState("Deleting...");
    setError(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/books/${book.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete book");
      }

      router.push("/books");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setActionState(null);
    }
  }

  if (loading) {
    return <p className="text-sm text-stone-600">Loading book details...</p>;
  }

  if (error && !book) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Error loading book: {error}
      </div>
    );
  }

  if (!book) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-6 text-stone-700">
        Book not found.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl">
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-emerald-700">
          Book Details
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">{book.title}</h1>
        <p className="mt-2 text-lg text-stone-600">by {book.author}</p>

        <dl className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl bg-stone-50 p-4">
            <dt className="text-sm font-medium text-stone-500">Status</dt>
            <dd className="mt-1 text-lg font-semibold text-stone-900">
              {book.status.replaceAll("_", " ")}
            </dd>
          </div>
          <div className="rounded-2xl bg-stone-50 p-4">
            <dt className="text-sm font-medium text-stone-500">Rating</dt>
            <dd className="mt-1 text-lg font-semibold text-stone-900">
              {book.rating ?? "Not rated yet"}
            </dd>
          </div>
        </dl>

        {error ? (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {error}
          </div>
        ) : null}

        {actionState ? (
          <p className="mt-4 text-sm text-stone-500">{actionState}</p>
        ) : null}

        <div className="mt-8 flex flex-wrap gap-3">
          <button
            onClick={markAsRead}
            className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            Mark as Read
          </button>
          <button
            onClick={deleteBook}
            className="rounded-full border border-red-300 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50"
          >
            Delete Book
          </button>
        </div>
      </div>
    </div>
  );
}
