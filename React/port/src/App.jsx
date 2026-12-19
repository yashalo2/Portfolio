import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import PortfolioStudioAndInbox from "./AdminDashboard.jsx";
import "./App.css";
import Portfolio from "./portfolio.jsx";
import Projects from "./ProjectPage.jsx";
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/yasinDashboard" element={<PortfolioStudioAndInbox />} />
        <Route path="/" element={<Portfolio />} />
        <Route path="/projects" element={<Projects />} />
      </Routes>
    </Router>
  );
}

export default App;
