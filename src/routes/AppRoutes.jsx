import { Routes, Route } from "react-router-dom";
import Landing from "../pages/Landing";
import Quiz from "../pages/Quiz";
import Explore from "../pages/Explore";

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/explore" element={<Explore />} />
    </Routes>
  );
}