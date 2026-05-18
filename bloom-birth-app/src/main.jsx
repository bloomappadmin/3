import React from "react";
import { createRoot } from "react-dom/client";
import BirthPlanApp from "./App.jsx";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BirthPlanApp />
  </React.StrictMode>
);
