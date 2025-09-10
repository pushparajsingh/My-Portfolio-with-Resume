import React from "react";
import { Route, Routes } from "react-router-dom";
import Layout from "../components/layout";
import MainPage from "../pages";
import PortfolioDetails from "../pages/portfolio-details.jsx";

const PublicRoutes = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<MainPage />} />
        <Route path="/PortfolioDetails" element={<PortfolioDetails />} />
      </Routes>
    </Layout>
  );
};

export default PublicRoutes;
