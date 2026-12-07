import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";

// index.html carries default SEO tags for crawlers that do not run
// JavaScript. Remove them before React renders so each page's own tags
// (set by components/SEO.jsx) are the only ones in <head>.
document.querySelectorAll("[data-static-seo]").forEach((el) => el.remove());

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <React.StrictMode>
    <BrowserRouter>
      <HelmetProvider>
        <App />
      </HelmetProvider>
    </BrowserRouter>
  </React.StrictMode>
);
