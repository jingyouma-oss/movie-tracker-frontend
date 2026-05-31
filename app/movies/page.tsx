"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

interface Movie {
  id: number;
  title: string;
  director: string;
  status: string;
  genre: string;
  release_year: number;
  rating: number | null;
}

export default function MoviesPage() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState("all");

  useEffect(() => {
    async function loadMovies() {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies`, {
          cache: "no-store",
        });
        if (!res.ok) {
          throw new Error("Failed to fetch movies");
        }
        const data: Movie[] = await res.json();
        setMovies(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Unknown error");
      } finally {
        setLoading(false);
      }
    }

    loadMovies();
  }, []);

  const filteredMovies = useMemo(() => {
    if (statusFilter === "all") return movies;
    return movies.filter((movie) => movie.status === statusFilter);
  }, [movies, statusFilter]);

  if (loading) {
    return <p className="text-sm text-stone-600">Loading movies...</p>;
  }

  if (error) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Error loading movies: {error}
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-700">
            Watchlist
          </p>
          <h1 className="text-3xl font-semibold tracking-tight">Movies</h1>
          <p className="mt-2 max-w-2xl text-sm text-stone-600">
            Browse your saved movies, filter them by watch status, and open any
            movie to manage its details and reviews.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-full border border-stone-300 bg-white px-4 py-3 text-sm outline-none transition focus:border-cyan-500"
          >
            <option value="all">All statuses</option>
            <option value="want_to_watch">Want to watch</option>
            <option value="watching">Watching</option>
            <option value="watched">Watched</option>
          </select>
          <Link
            href="/movies/new"
            className="inline-flex rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
          >
            Add Movie
          </Link>
        </div>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {filteredMovies.map((movie) => (
          <article
            key={movie.id}
            className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200"
          >
            <div className="flex items-center justify-between gap-3">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-stone-500">
                {movie.status.replaceAll("_", " ")}
              </p>
              <span className="rounded-full bg-stone-100 px-3 py-1 text-xs font-medium text-stone-700">
                {movie.genre}
              </span>
            </div>
            <h2 className="mt-3 text-2xl font-semibold text-stone-900">
              {movie.title}
            </h2>
            <p className="mt-1 text-sm text-stone-600">
              Directed by {movie.director}
            </p>
            <p className="mt-4 text-sm text-stone-600">
              Release year: {movie.release_year}
            </p>
            <p className="mt-1 text-sm text-stone-600">
              Rating: {movie.rating ?? "Not rated yet"}
            </p>
            <Link
              href={`/movies/${movie.id}`}
              className="mt-6 inline-flex rounded-full border border-stone-300 px-4 py-2 text-sm font-semibold transition hover:border-cyan-500 hover:text-cyan-700"
            >
              View Details
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
