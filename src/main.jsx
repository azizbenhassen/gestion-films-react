import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { FavorisProvider } from "./context/FavorisContext";
import { FilmsProvider } from "./context/FilmsContext";
import "./index.css";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <FilmsProvider>
        <FavorisProvider>
          <App />
        </FavorisProvider>
      </FilmsProvider>
    </BrowserRouter>
  </StrictMode>
);
