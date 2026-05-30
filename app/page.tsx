import Link from "next/link";

export default function Home() {
  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-8">
      <section className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-stone-200 sm:p-12">
        <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-sm font-medium text-emerald-800">
          Week 4 Lab Deliverable
        </span>
        <h1 className="mt-5 text-4xl font-semibold tracking-tight text-stone-900 sm:text-5xl">
          A full stack Book Tracker backed by FastAPI and PostgreSQL
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-stone-600">
          This app upgrades the Week 3 in-memory API into a real database-backed
          service and connects it to a Next.js frontend where users can browse,
          add, update, and delete books entirely through the browser.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/books"
            className="rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700"
          >
            View My Books
          </Link>
          <Link
            href="/books/new"
            className="rounded-full border border-stone-300 px-5 py-3 text-sm font-semibold transition hover:border-emerald-500 hover:text-emerald-700"
          >
            Add a Book
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "Persistent Data",
            description:
              "Books are stored in PostgreSQL, so they remain available after the server restarts.",
          },
          {
            title: "Complete CRUD",
            description:
              "The UI supports listing, creating, updating status, and deleting books through API requests.",
          },
          {
            title: "Frontend Integration",
            description:
              "The app uses useEffect, loading states, error states, and an environment variable for the API URL.",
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
