import "@fontsource/open-sans/latin-300.css";
import "@fontsource/open-sans/latin-400.css";
import "@fontsource/open-sans/latin-600.css";
import "@fontsource/open-sans/latin-700.css";
import "./styles/main.scss";

import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { CardsBlock } from "./blocks/CardsBlock";
import { GalleryBlock } from "./blocks/GalleryBlock";
import content from "./data/content.json";
import type { PageContent } from "./types";

const pageContent: PageContent = content;

function App() {
  return (
    <main>
      <GalleryBlock {...pageContent.gallery} />
      <CardsBlock {...pageContent.cards} />
    </main>
  );
}

const rootElement = document.querySelector<HTMLElement>("#root");

if (!rootElement) {
  throw new Error("The page is missing its React root element.");
}

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
