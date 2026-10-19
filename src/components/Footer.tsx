import Link from "next/link";
import Logo from "./Logo";

export default function Footer({ home = true }: { home?: boolean }) {
  const base = home ? "" : "/";
  return (
    <footer className="footer wrap">
      <div className="footer__row">
        <p>Private estate in North Bali. Three villas for stays, groups and celebrations.</p>
        <nav aria-label="Footer">
          <a href={`${base}#villas`}>Villas</a>
          <a href={`${base}#estate-builder`}>Combinations</a>
          <a href={`${base}#events`}>Events</a>
          <a href={`${base}#gallery`}>Gallery</a>
          <a href="https://www.facebook.com/villalovinabeach" target="_blank" rel="noopener noreferrer">Facebook</a>
        </nav>
      </div>
      <div data-reveal className="footer__mark">
        <Logo className="footer__logo" />
      </div>
      <div className="footer__legal">
        <span>© 2026 Lovina Beach Estate Bali</span>
        <span>
          <Link href="/privacy">Privacy</Link>
          <Link href="/cookies">Cookies</Link>
          <Link href="/disclaimer">Disclaimer</Link>
          <Link href="/partners">Partners</Link>
        </span>
      </div>
    </footer>
  );
}
