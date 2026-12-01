import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
// Cobalt brand fonts, self-hosted (no Google Fonts request).
import "@fontsource/commissioner/400.css";
import "@fontsource/commissioner/600.css";
import "@fontsource/commissioner/700.css";
import "@fontsource/literata/400.css";
import "@fontsource/literata/500.css";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
