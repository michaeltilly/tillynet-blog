import { focusAreas } from "@/lib/profile";

const credentials = [
  "CCNP Enterprise",
  "DevNet Specialist",
  "CCIE Enterprise Infrastructure lab in progress",
  "Security+ CE",
  "Active DoD Secret clearance",
];

export function SkillsOverview() {
  return (
    <section className="py-20">
      <div className="mx-auto max-w-5xl px-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
          What I Work On
        </h2>
        <p className="mt-2 max-w-3xl text-gray-600 dark:text-gray-400">
          I work across the full Cisco portfolio. My depth is in enterprise
          infrastructure, and these are the areas I am most often asked to lead.
        </p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {focusAreas.map((area) => (
            <div
              key={area.name}
              className="rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-gray-950 p-5"
            >
              <h3 className="font-semibold text-gray-900 dark:text-white">
                {area.name}
              </h3>
              <p className="mt-1 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                {area.detail}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-2">
          {credentials.map((item) => (
            <span
              key={item}
              className="rounded-md bg-gray-100 dark:bg-gray-800 px-2.5 py-1 text-sm text-gray-600 dark:text-gray-400"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
