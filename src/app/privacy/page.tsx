import type { Metadata } from "next";
import { pageMetadata } from "@/lib/page-meta";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description: "How Cyber Talks counts visits and what data the site does and does not collect.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">Privacy</p>
        <h1 className="mt-2 font-display text-2xl font-bold tracking-[0.06em] text-acid">Privacy</h1>
      </header>

      <div className="max-w-2xl space-y-4 text-sm leading-relaxed text-mint/70">
        <p>
          Cyber Talks is an unofficial, independent archive of publicly available cybersecurity
          conference talks. It is not affiliated with or endorsed by any conference organizer.
        </p>
        <p>This site uses two analytics tools to count visits:</p>
        <ul className="list-disc space-y-1.5 pl-5">
          <li>
            Umami, which is cookieless and does not collect personal data. See Umami&apos;s privacy
            policy:{" "}
            <a href="https://umami.is/privacy" className="link" target="_blank" rel="noreferrer">
              https://umami.is/privacy
            </a>
          </li>
          <li>
            StatCounter, which uses cookies. See StatCounter&apos;s privacy policy:{" "}
            <a
              href="https://statcounter.com/about/legal/"
              className="link"
              target="_blank"
              rel="noreferrer"
            >
              https://statcounter.com/about/legal/
            </a>
          </li>
        </ul>
        <p>We do not run ads, and we do not sell your data.</p>
      </div>
    </div>
  );
}
