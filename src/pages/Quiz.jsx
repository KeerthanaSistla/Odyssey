import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { questions } from "../data/questions";
import { motion } from "framer-motion";

export default function Quiz() {
  const navigate = useNavigate();

  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [scores, setScores] = useState({
    analytical: 0,
    creativity: 0,
    leadership: 0,
    social: 0,
    risk: 0,
    curiosity: 0,
  });

  const handleAnswer = (option) => {
    const updatedScores = { ...scores };

    Object.entries(option.traits).forEach(([trait, value]) => {
      updatedScores[trait] += value;
    });

    setScores(updatedScores);

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      localStorage.setItem(
        "odysseyProfile",
        JSON.stringify(updatedScores)
      );

      navigate("/explore");
    }
  };

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center px-6">

      <motion.div
        key={question.id}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-2xl w-full"
      >

        <div className="mb-4 text-gray-400">
          Question {currentQuestion + 1} / {questions.length}
        </div>

        <h1 className="text-4xl font-bold mb-10">
          {question.text}
        </h1>

        <div className="grid gap-4">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleAnswer(option)}
              className="bg-zinc-900 border border-zinc-800 p-5 rounded-xl hover:bg-zinc-800 transition"
            >
              {option.text}
            </button>
          ))}
        </div>

      </motion.div>

    </div>
  );
}