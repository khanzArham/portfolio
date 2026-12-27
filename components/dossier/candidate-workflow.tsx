const steps = [
  ["Upload résumé", "Submit a synthetic résumé for background processing."],
  [
    "Extract details",
    "The demo uses mock extraction. Gemini is the intended live provider.",
  ],
  [
    "Review candidate profile",
    "Correct and save the extracted skills and details.",
  ],
  [
    "Rank job matches",
    "Rank the four seeded jobs against the reviewed profile.",
  ],
] as const;

export function CandidateWorkflow() {
  return (
    <figure className="mt-5 rounded-lg border border-line bg-surface-raised p-4 sm:p-5">
      <figcaption className="font-semibold">
        Local candidate workflow
      </figcaption>
      <p className="mt-3 rounded-md border border-line bg-surface p-3 text-left text-sm">
        <strong>Authentication:</strong> Candidate sign-in → FastAPI login →
        JWT-authenticated workspace.
      </p>
      <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm marker:font-semibold marker:text-accent">
        {steps.map(([title, detail]) => (
          <li key={title} className="rounded-md border border-line px-3 py-2">
            <span className="block font-semibold">{title}</span>
            <span className="block text-muted">{detail}</span>
          </li>
        ))}
      </ol>
    </figure>
  );
}
