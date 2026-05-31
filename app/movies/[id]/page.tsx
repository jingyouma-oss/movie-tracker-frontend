"use client";

import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

interface Review {
  id: number;
  movie_id: number;
  reviewer_name: string;
  comment: string;
  score: number;
  watched_on: string | null;
}

interface MovieDetail {
  id: number;
  title: string;
  director: string;
  status: string;
  genre: string;
  release_year: number;
  rating: number | null;
  reviews: Review[];
}

export default function MovieDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const id = Number(params.id);
  const invalidId = Number.isNaN(id);

  const [movie, setMovie] = useState<MovieDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [actionState, setActionState] = useState<string | null>(null);
  const [reviewerName, setReviewerName] = useState("Jingyou Ma");
  const [comment, setComment] = useState("");
  const [score, setScore] = useState("5");
  const [watchedOn, setWatchedOn] = useState("2026-05-30");

  async function fetchMovieDetails(movieId: number) {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies/${movieId}`, {
      cache: "no-store",
    });
    if (!res.ok) {
      throw new Error("Failed to fetch movie details");
    }
    return (await res.json()) as MovieDetail;
  }

  useEffect(() => {
    if (invalidId) {
      return;
    }

    let active = true;

    async function loadInitialMovie() {
      try {
        const data = await fetchMovieDetails(id);
        if (active) {
          setMovie(data);
        }
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Unknown error");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadInitialMovie();

    return () => {
      active = false;
    };
  }, [id, invalidId]);

  async function refreshMovie() {
    const data = await fetchMovieDetails(id);
    setMovie(data);
    setLoading(false);
  }

  async function markAsWatched() {
    if (!movie) return;
    setActionState("Updating...");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies/${movie.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: "watched",
          rating: movie.rating ?? 5,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update movie");
      }

      await refreshMovie();
      setActionState("Movie updated successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setActionState(null);
      setLoading(false);
    }
  }

  async function deleteMovie() {
    if (!movie) return;
    setActionState("Deleting...");
    setError(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/movies/${movie.id}`, {
        method: "DELETE",
      });

      if (!res.ok) {
        throw new Error("Failed to delete movie");
      }

      router.push("/movies");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setActionState(null);
      setLoading(false);
    }
  }

  async function submitReview(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!movie) return;
    setActionState("Saving review...");
    setError(null);
    setLoading(true);

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/movies/${movie.id}/reviews`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            reviewer_name: reviewerName,
            comment,
            score: Number(score),
            watched_on: watchedOn,
          }),
        },
      );

      if (!res.ok) {
        throw new Error("Failed to create review");
      }

      setComment("");
      await refreshMovie();
      setActionState("Review added successfully");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error");
      setActionState(null);
    }
  }

  if (invalidId) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Invalid movie id.
      </div>
    );
  }

  if (loading) {
    return <p className="text-sm text-stone-600">Loading movie details...</p>;
  }

  if (error && !movie) {
    return (
      <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-red-700">
        Error loading movie: {error}
      </div>
    );
  }

  if (!movie) {
    return (
      <div className="rounded-2xl border border-stone-200 bg-white p-6 text-stone-700">
        Movie not found.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl">
      <div className="grid gap-6 lg:grid-cols-[1.25fr_0.95fr]">
        <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan-700">
            Movie Details
          </p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight">{movie.title}</h1>
          <p className="mt-2 text-lg text-stone-600">Directed by {movie.director}</p>

          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-stone-50 p-4">
              <dt className="text-sm font-medium text-stone-500">Status</dt>
              <dd className="mt-1 text-lg font-semibold text-stone-900">
                {movie.status.replaceAll("_", " ")}
              </dd>
            </div>
            <div className="rounded-2xl bg-stone-50 p-4">
              <dt className="text-sm font-medium text-stone-500">Rating</dt>
              <dd className="mt-1 text-lg font-semibold text-stone-900">
                {movie.rating ?? "Not rated yet"}
              </dd>
            </div>
            <div className="rounded-2xl bg-stone-50 p-4">
              <dt className="text-sm font-medium text-stone-500">Genre</dt>
              <dd className="mt-1 text-lg font-semibold text-stone-900">{movie.genre}</dd>
            </div>
            <div className="rounded-2xl bg-stone-50 p-4">
              <dt className="text-sm font-medium text-stone-500">Release year</dt>
              <dd className="mt-1 text-lg font-semibold text-stone-900">
                {movie.release_year}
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
              onClick={markAsWatched}
              className="rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
            >
              Mark as Watched
            </button>
            <button
              onClick={deleteMovie}
              className="rounded-full border border-red-300 px-5 py-3 text-sm font-semibold text-red-700 transition hover:bg-red-50"
            >
              Delete Movie
            </button>
          </div>
        </section>

        <section className="space-y-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
            <h2 className="text-xl font-semibold text-stone-900">Reviews</h2>
            <div className="mt-4 space-y-4">
              {movie.reviews.length === 0 ? (
                <p className="text-sm text-stone-600">No reviews yet for this movie.</p>
              ) : (
                movie.reviews.map((review) => (
                  <article
                    key={review.id}
                    className="rounded-2xl border border-stone-200 p-4"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-stone-900">
                          {review.reviewer_name}
                        </h3>
                        <p className="text-sm text-stone-500">
                          Score: {review.score}/5
                        </p>
                      </div>
                      <span className="text-xs text-stone-500">
                        {review.watched_on ?? "No date"}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-6 text-stone-600">
                      {review.comment}
                    </p>
                  </article>
                ))
              )}
            </div>
          </div>

          <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200">
            <h2 className="text-xl font-semibold text-stone-900">Add a review</h2>
            <form onSubmit={submitReview} className="mt-4 space-y-4">
              <input
                value={reviewerName}
                onChange={(e) => setReviewerName(e.target.value)}
                className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
                placeholder="Reviewer name"
              />
              <textarea
                required
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                className="min-h-28 w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
                placeholder="What did you think about this movie?"
              />
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="number"
                  min="1"
                  max="5"
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
                  placeholder="Score"
                />
                <input
                  value={watchedOn}
                  onChange={(e) => setWatchedOn(e.target.value)}
                  className="w-full rounded-2xl border border-stone-300 px-4 py-3 outline-none transition focus:border-cyan-500"
                  placeholder="Watched on"
                />
              </div>
              <button
                type="submit"
                className="rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
              >
                Save Review
              </button>
            </form>
          </div>
        </section>
      </div>
    </div>
  );
}
