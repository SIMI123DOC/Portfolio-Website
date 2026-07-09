import { StrictMode, createElement } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// Uses createElement instead of JSX so this file can stay a plain .js file
createRoot(document.getElementById("root")).render(
  createElement(StrictMode, null, createElement(App))
);
