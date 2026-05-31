import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-5xl flex-col gap-8">
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200 sm:p-12">
        <span className="inline-flex rounded-full bg-cyan-100 px-3 py-1 text-sm font-medium text-cyan-800">
          Mini Project 2
        </span>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          Track what you want to watch and save reviews in one place
        </h1>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-stone-600">
          Movie Tracker is a full stack app for organizing your movie watchlist,
          updating watch progress, and storing reviews for each title. It is
          designed for students and movie fans who want a simple but structured
          way to remember what they watched and what they thought about it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/movies"
            className="rounded-full bg-cyan-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-700"
          >
            Browse Movies
          </Link>
          <Link
            href="/movies/new"
            className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold transition hover:border-cyan-500 hover:text-cyan-700"
          >
            Add a Movie
          </Link>
        </div>
      </section>

      <section className="grid gap-4 md:grid-cols-3">
        {[
          {
            title: "Movie Watchlist",
            description:
              "Save movies by title, director, genre, release year, and watch status.",
          },
          {
            title: "Review History",
            description:
              "Each movie can store multiple personal reviews, making the app more useful than a simple checklist.",
          },
          {
            title: "Persistent Backend",
            description:
              "All records are stored in PostgreSQL through a FastAPI backend, so your data survives restarts.",
          },
        ].map((item) => (
          <article
            key={item.title}
            className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200"
          >
            <h2 className="text-lg font-semibold text-stone-900">{item.title}</h2>
            <p className="mt-2 text-sm leading-6 text-stone-600">
              {item.description}
            </p>
          </article>
        ))}
      </section>
    </div>
  );
}
