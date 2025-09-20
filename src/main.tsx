import "modern-normalize";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ModalFormPage from "./ModalFormPage";

createRoot(document.body.appendChild(document.createElement("div"))).render(
  <StrictMode>
    <ModalFormPage />
  </StrictMode>
);
