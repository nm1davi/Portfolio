import { useEffect } from "react";

const BASE = "Nicolás Davi · Desarrollo de software, automatización e IA";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Nicolás Davi` : BASE;
  }, [title]);
}
