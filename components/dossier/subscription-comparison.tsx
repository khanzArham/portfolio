"use client";

import { useId, useState } from "react";

const views = {
  Before: {
    summary:
      "Old listeners stayed attached when their components unmounted. Re-renders could attach more listeners for the same order data.",
    steps: [
      "Parent component attaches onSnapshot",
      "Re-render adds another listener",
      "Previous listeners keep reading",
    ],
  },
  After: {
    summary:
      "The custom React hook returns Firestore’s unsubscribe function as its cleanup. When the component unmounts, that listener detaches.",
    steps: [
      "Custom hook attaches onSnapshot",
      "Component unmounts",
      "Hook cleanup unsubscribes",
    ],
  },
} as const;

type View = keyof typeof views;
const viewNames = ["Before", "After"] as const;

export function SubscriptionComparison() {
  const id = useId();
  const [view, setView] = useState<View>("Before");
  const { summary, steps } = views[view];

  return (
    <section
      aria-labelledby={`${id}-title`}
      className="flex flex-col gap-4 rounded-lg border border-line bg-surface-raised p-5 sm:p-6"
    >
      <h2 id={`${id}-title`} className="font-editorial text-3xl">
        Firestore listener lifecycle
      </h2>
      <p className="text-left text-sm text-muted">
        Conceptual diagram of the behavior described in the failure log.
      </p>
      <fieldset className="flex flex-wrap gap-2">
        <legend className="sr-only">Before or after cleanup</legend>
        {viewNames.map((name) => (
          <label key={name} className="cursor-pointer">
            <input
              type="radio"
              name={id}
              className="peer sr-only"
              checked={view === name}
              onChange={() => setView(name)}
            />
            <span className="inline-flex min-h-11 items-center rounded-md border border-line-strong px-4 text-sm font-medium peer-checked:border-accent peer-checked:bg-accent peer-checked:text-on-accent peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
              {name}
            </span>
          </label>
        ))}
      </fieldset>
      <div aria-live="polite" className="flex flex-col gap-3">
        <p className="max-w-prose text-left text-muted">{summary}</p>
        <ol className="grid gap-2 sm:grid-cols-3">
          {steps.map((step, index) => (
            <li
              key={step}
              className="flex gap-2 rounded-md border border-line bg-surface p-3 text-sm"
            >
              <span aria-hidden="true" className="font-mono text-accent">
                {index + 1}.
              </span>
              {step}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
