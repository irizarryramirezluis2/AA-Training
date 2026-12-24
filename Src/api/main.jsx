import React from "react";
import ReactDOM from "react-dom/client";

import App from "./app.jsx";
import { ThemeProvider } from "./lib/ThemeContext.jsx";
import "./index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The application root element was not found.");
}

ReactDOM.createRoot(rootElement).render(
  <React.StrictMode>
    <ThemeProvider>
      <App />
    </ThemeProvider>
  </React.StrictMode>
);