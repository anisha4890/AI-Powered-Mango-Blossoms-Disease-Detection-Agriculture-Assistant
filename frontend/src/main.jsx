import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";

import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Home from "./pages/Home";
import Detect from "./pages/Detect";
import Chat from "./pages/Chat";
import Performance from "./pages/Performance";
import About from "./pages/About";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <BrowserRouter>

      <Routes>

        <Route path="/" element={<MainLayout />}>

          <Route index element={<Home />} />

          <Route
            path="detect"
            element={<Detect />}
          />

          <Route
            path="chat"
            element={<Chat />}
          />

          <Route
            path="performance"
            element={<Performance />}
          />

          <Route
            path="about"
            element={<About />}
          />

        </Route>

      </Routes>

    </BrowserRouter>

  </React.StrictMode>
);