import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import "aos/dist/aos.css";
import Header from "./components/header";
import Footer from "./components/footer";
import PortfolioDetails from "./pages/portfolio-details";
import { BrowserRouter } from "react-router-dom";
import IndexRoute from "./routes/IndexRoutes";

function App() {
  return (
    <BrowserRouter>
      <IndexRoute />
    </BrowserRouter>
  );
}

export default App;
