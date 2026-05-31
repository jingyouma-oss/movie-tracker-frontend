"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function NewMoviePage() {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [director, setDirector] = useState("");
  const [genre, setGenre] = useState("Sci-Fi");
  const [releaseYear, setReleaseYear] = useState("2024");
  const [status, setStatus] = useState("want_to_watch");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsSubmitting(true);
    setError(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title,
          director,
          genre,
          release_year: Number(releaseYear),
          status,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to create movie");
      }

      router.push("/movies");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
        <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-700">
          Create
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Add a new movie</h1>
        <p className="mt-3 text-stone-600">
          Save a movie to your watchlist so you can update its status and attach
          reviews later.
        </p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">Title</span>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
              placeholder="Arrival"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">Director</span>
            <input
              required
              value={director}
              onChange={(e) => setDirector(e.target.value)}
              className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
              placeholder="Denis Villeneuve"
            />
          </label>

          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">Genre</span>
              <input
                required
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
              />
            </label>

            <label className="block">
              <span className="mb-2 block text-sm font-medium text-stone-700">
                Release year
              </span>
              <input
                required
                type="number"
                value={releaseYear}
                onChange={(e) => setReleaseYear(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
              />
            </label>
          </div>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-stone-700">Status</span>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
            >
              <option value="want_to_watch">Want to watch</option>
              <option value="watching">Watching</option>
              <option value="watched">Watched</option>
            </select>
          </label>

          {error ? (
            <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700 disabled:cursor-not-allowed disabled:bg-cyan-300"
          >
            {isSubmitting ? "Saving..." : "Create Movie"}
          </button>
        </form>
      </div>
    </div>
  );
}
