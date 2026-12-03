import { useState } from "react";
import AdminDashboard from "./AdminDashboard.jsx";
import "./App.css";
function App() {
  const [count, setCount] = useState(0);

  return <AdminDashboard />;
}

export default App;
