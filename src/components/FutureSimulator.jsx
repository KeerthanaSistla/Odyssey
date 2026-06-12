import { useMemo, useState } from "react";

const FUTURES = [5, 10, 20];

function simulate({ years, careerLabel, profile }) {
  const traitSummary = profile?.topTraits?.length ? profile.topTraits.join(", ") : "Exploration";

  // Deterministic placeholder possibility map
  const stage = years <= 5 ? "Foundation" : years <= 10 ? "Specialization" : "Leadership / Influence";

  const focus = (() => {
    if (!careerLabel) return "Build experiments and collect signals";
    if (careerLabel.includes("Engineer")) return "Choose one deep track + ship 2-3 meaningful projects";
    if (careerLabel.includes("Product")) return "Run discovery→build→measure loops with real users";
    if (careerLabel.includes("Founder")) return "Validate a wedge + iterate business model & team";
    return "Run small experiments and adapt";
  })();

  return {
    headline: `${years} years later (${stage})`,
    focus: focus,
    note: `Powered by your identity traits (${traitSummary}) — possibility map only (not prediction).`
  };
}

export default function FutureSimulator({ careerLabel, profile }) {
  const [years, setYears] = useState(5);

  const result = useMemo(
    () => simulate({ years, careerLabel, profile }),
    [years, careerLabel, profile]
  );

  return (
    <div className="mt-6">
      <h3 className="font-bold mb-3">Parallel Futures (scaffold)</h3>

      <div className="flex gap-2 mb-3">
        {FUTURES.map((y) => (
          <button
            key={y}
            onClick={() => setYears(y)}
            className={
              "px-3 py-2 rounded-lg border transition " +
              (years === y
                ? "bg-white text-black border-white"
                : "bg-zinc-900 text-white border-zinc-800 hover:bg-zinc-800")
            }
          >
            +{y}y
          </button>
        ))}
      </div>

      <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
        <div className="font-semibold mb-2">{result.headline}</div>
        <div className="text-zinc-300 mb-3">{result.focus}</div>
        <div className="text-zinc-500 text-sm">{result.note}</div>
      </div>
    </div>
  );
}

