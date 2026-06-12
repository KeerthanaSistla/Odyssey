import OdysseyChat from "./OdysseyChat";

export default function CareerPanel({
  career,
  onClose,
  onExpand
}) {
  if (!career) return null;

  return (
    <div
      className="
      absolute
      right-0
      top-0
      h-full
      w-[400px]
      bg-zinc-950
      text-white
      border-l
      border-zinc-800
      p-6
      z-50
      overflow-y-auto
      "
    >
      <button
        onClick={onClose}
        className="mb-6 text-zinc-400"
      >
        Close
      </button>

      <h1 className="text-3xl font-bold mb-4">
        {career.label}
      </h1>

      <p className="text-zinc-300 mb-6">
        {career.description}
      </p>

      <div className="mb-6">
        <h3 className="font-bold mb-2">
          Salary
        </h3>

        <p>{career.salary}</p>
      </div>

      <div className="mb-6">
        <h3 className="font-bold mb-2">
          Growth
        </h3>

        <p>{career.growth}</p>
      </div>

      <div className="mb-6">
        <h3 className="font-bold mb-2">
          Skills
        </h3>

        {career.skills.map(skill => (
          <div
            key={skill}
            className="
            bg-zinc-800
            px-3
            py-2
            rounded-lg
            mb-2
            "
          >
            {skill}
          </div>
        ))}
      </div>

      <button
        onClick={() => onExpand(career)}
        className="
        w-full
        bg-white
        text-black
        p-3
        rounded-xl
        font-semibold
        "
      >
        Explore Related Careers
      </button>

      <OdysseyChat career={career} />
    </div>
  );
}
