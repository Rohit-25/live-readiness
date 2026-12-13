import { useEffect } from "react";

export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = title
      ? `${title} · Live Readiness`
      : "Live Readiness · Free production readiness checklist for web apps";
  }, [title]);
}
