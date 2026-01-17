import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import LandingPage from "./Components/LandingPage";
import About from "./Components/About";
import Login from "./Components/Login";
import Signup from "./Components/Signup";
import Dashboard from "./Components/Dashboard";
import TesterDashboard from "./Components/TesterDashboard";
import AdminDashboard from "./Components/AdminDashboard";
import DeveloperDashboard from "./Components/DeveloperDashboard";


export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tester" element={<TesterDashboard />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/developer" element={<DeveloperDashboard />} />
      </Routes>
    </Router>
  );
}
