import { useNavigate } from "react-router-dom";

export default function Landing() {

  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center">

      <h1 className="text-8xl font-bold mb-4">
        Odyssey
      </h1>

      <p className="text-xl text-gray-400 mb-10">
        Explore every possible future.
      </p>

      <button
        onClick={() => navigate("/quiz")}
        className="bg-white text-black px-8 py-4 rounded-xl font-semibold"
      >
        Start Journey
      </button>

    </div>
  );
}