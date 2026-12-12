"use client";

import { useState, useEffect } from "react";
import {
  PageContentConfig,
  getPageContentBySlugFromFirestore,
} from "@/lib/firestoreService";

export function usePageCms(
  slug: string,
  fallback: Partial<PageContentConfig>
): Partial<PageContentConfig> {
  const [content, setContent] = useState<Partial<PageContentConfig>>(fallback);

  useEffect(() => {
    let active = true;

    const load = async () => {
      // 1. Instant localStorage CMS cache check
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("vl_cms_pages");
          if (raw) {
            const list = JSON.parse(raw) as PageContentConfig[];
            const found = list.find((p) => p.slug === slug);
            if (found && active) {
              setContent((prev) => ({ ...prev, ...found }));
            }
          }
        } catch {
          // ignore
        }
      }

      // 2. Live Firestore sync
      const remote = await getPageContentBySlugFromFirestore(slug);
      if (remote && active) {
        setContent((prev) => ({ ...prev, ...remote }));
      }
    };

    load();
    return () => {
      active = false;
    };
  }, [slug]);

  return content;
}
