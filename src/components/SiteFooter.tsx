import Link from "next/link";
import stats from "@/generated/stats.json";

export function SiteFooter() {

  return (
    <footer className="min-h-[9rem] border-t border-acid/15 px-4 py-6">
      <div className="mx-auto max-w-7xl space-y-3">
        <p className="max-w-3xl text-[12px] leading-relaxed text-mint/55">
          This is an unofficial archive. Cyber Talks is not affiliated with or endorsed by DEF CON,
          the Dark Tangent, Black Hat, RSA Conference, TROOPERS, or any other conference
          organizer.
        </p>
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-mint/50">
          <div className="flex flex-wrap gap-x-5 gap-y-1">
            <span>{stats.talks} talks</span>
            <span>{stats.speakers} speakers</span>
            <span>{stats.villages} villages</span>
            <span>{stats.events} events</span>
          </div>
          <div className="flex flex-wrap gap-x-5 gap-y-1 max-[599px]:gap-y-0">
            <Link href="/" className="hover:text-cyan max-[599px]:inline-flex max-[599px]:min-h-11 max-[599px]:items-center">
              Browse
            </Link>
            <Link href="/topics" className="hover:text-cyan max-[599px]:inline-flex max-[599px]:min-h-11 max-[599px]:items-center">
              Topics
            </Link>
            <Link href="/speakers" className="hover:text-cyan max-[599px]:inline-flex max-[599px]:min-h-11 max-[599px]:items-center">
              Speakers
            </Link>
            <Link href="/api" className="hover:text-cyan max-[599px]:inline-flex max-[599px]:min-h-11 max-[599px]:items-center">
              API
            </Link>
            <Link href="/privacy" className="hover:text-cyan max-[599px]:inline-flex max-[599px]:min-h-11 max-[599px]:items-center">
              Privacy
            </Link>
            <a href="mailto:Andrew@CyberTalks.org" className="normal-case hover:text-cyan max-[599px]:inline-flex max-[599px]:min-h-11 max-[599px]:items-center">
              Contact: Andrew@CyberTalks.org
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
