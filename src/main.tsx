import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";
import "@fontsource-variable/bricolage-grotesque";
import "@fontsource-variable/source-sans-3";
import "./styles/tokens.css";
import "./index.css";

document.documentElement.dataset.theme = "dark";
document.documentElement.classList.add("dark");

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
