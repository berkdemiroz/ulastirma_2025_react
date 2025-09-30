import React from "react";
import ReactDOM from "react-dom/client";
import "./utils/App.css";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import DashboardPage from "./pages/DashboardPage";
import Control from "./pages/Control";

const route = (
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/dashboard" element={<Control item={<DashboardPage />} />} />
    </Routes>
    <ToastContainer />
  </BrowserRouter>
);

const root = ReactDOM.createRoot(
  document.getElementById("not-root") as HTMLElement,
);
root.render(route);
