"use client";

import { useSyncExternalStore } from "react";

// The path does not change while this page is shown (each learn page is a
// separate static page), so there is nothing to subscribe to.
const subscribe = () => () => {};
const getPath = () => window.location.pathname;

export default function LanguageSwitch({ locale }: { locale: "en" | "ja" }) {
  // null on the server and during hydration: link to the section top until
  // the current path is known.
  const path = useSyncExternalStore(subscribe, getPath, () => null);

  let href: string;
  if (path === null) {
    href = locale === "ja" ? "/learn" : "/ja/learn";
  } else if (locale === "ja") {
    // We're on /ja/learn[/...], link to equivalent EN URL
    href = path.replace(/^\/ja/, "") || "/learn";
  } else {
    // We're on /learn[/...], link to equivalent JA URL
    href = path.startsWith("/learn") ? `/ja${path}` : "/ja/learn";
  }

  // The flag and text describe the *target* language: where the button
  // takes you, not where you currently are.
  const targetIsJa = locale !== "ja";
  const flag = targetIsJa ? "🇯🇵" : "🇬🇧";
  const label = targetIsJa ? "日本語" : "English";

  return (
    <a
      href={href}
      hrefLang={targetIsJa ? "ja" : "en"}
      className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium no-underline transition-colors"
      style={{
        boxShadow: "0px 0px 0px 1px var(--shadow-border)",
        color: "var(--gray-600)",
      }}
    >
      <span aria-hidden="true">{flag}</span>
      <span className="hidden sm:inline">{label}</span>
    </a>
  );
}
