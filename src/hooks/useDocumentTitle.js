import { useEffect } from "react";

const BASE = "Nicolas Davi · Desarrollador full-stack";

export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Nicolas Davi` : BASE;
  }, [title]);
}
