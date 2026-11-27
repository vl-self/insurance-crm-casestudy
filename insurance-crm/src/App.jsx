import { useState } from "react";
import heroImg from "./assets/hero.png";

import viteLogo from "./assets/vite.svg";
import { Outlet } from "react-router";
import "./App.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import MainLayout from "./components/MainLayout";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div id="insurance-crm">
      <Header />
      <MainLayout />
      <Footer />
    </div>
  );
}

export default App;
