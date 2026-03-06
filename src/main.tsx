import "./index.css";
import AnimatedCards from "./components/HorizontalImageAnim.tsx";
import App from "./App.tsx";
import Channels from "./pages/featuresPages/Channels.tsx";
import VerticalImageAnim from "./components/VerticalImageAnim.tsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);