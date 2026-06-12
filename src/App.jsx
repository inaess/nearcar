import { Routes, Route, Navigate } from "react-router-dom";
import {
  Navbar,
  Hero,
  About,
  Features,
  TrajetParNous,
  Blogs,
  FaqTest,
  Footer,
  BentoGrid,
  Dashbord,
  Signup,
  Login,
  ProposerTrajet,
} from "./components";
import "./App.css";

function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />
      <Hero />
      <BentoGrid />
      <About />
      <Features />
      <TrajetParNous />
      <Blogs />
      <FaqTest />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/dashbord" element={<Dashbord />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/login" element={<Login />} />
      <Route path="*" element={<Navigate to="/" replace />} />
      <Route path="/proposer-trajet" element={<ProposerTrajet />} />
    </Routes>
  );
}

export default App;
