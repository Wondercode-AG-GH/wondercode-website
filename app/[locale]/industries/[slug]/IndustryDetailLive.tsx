"use client";

import { useOptimistic } from "@sanity/visual-editing/react";
import { IndustryPageView } from "@/components/site/subpages/IndustryPageView";
import type { SanityRecord, SubpageLabels } from "@/components/site/subpages/localized";
import type { Locale } from "@/lib/site";

/**
 * Keeps the page in sync with Studio edits through the visual-editing
 * channel: the server page fetches the document, this wrapper merges live
 * mutations into it and renders the same view again, without a reload.
 */
export default function IndustryDetailLive({
  industry: serverDocument,
  locale,
  labels,
}: {
  industry: SanityRecord | null;
  locale: Locale;
  labels: SubpageLabels;
}) {
  const doc = useOptimistic<SanityRecord | null>(serverDocument, (current, action) => {
    if (action.type !== "mutate") return current;
    const next = action.document as SanityRecord;
    if (next._type !== "industry") return current;
    return { ...(current ?? {}), ...next };
  });

  if (!doc) return null;
  return <IndustryPageView doc={doc} locale={locale} labels={labels} />;
}
