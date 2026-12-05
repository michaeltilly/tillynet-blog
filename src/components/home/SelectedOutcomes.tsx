import Link from "next/link";
import { outcomes } from "@/lib/profile";

const featured = [
  "A production network rebuilt in a weekend",
  "Hours instead of days to isolate a fault",
  "Thousands of devices back under management",
];

export function SelectedOutcomes() {
  const items = outcomes.filter((o) => featured.includes(o.title));

  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          Selected Outcomes
        </h2>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          What the work has looked like for the organizations I have supported.
        </p>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-6"
            >
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                {item.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {item.body}
              </p>
            </div>
          ))}
        </div>

        <Link
          href="/about"
          className="mt-8 inline-block text-sm font-semibold text-cyan-600 dark:text-cyan-400 hover:underline"
        >
          More outcomes and background &rarr;
        </Link>
      </div>
    </section>
  );
}
