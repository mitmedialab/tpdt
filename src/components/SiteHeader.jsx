// src/components/SiteHeader.jsx
import { Link, useLocation } from "react-router-dom";

export default function SiteHeader() {
  const { pathname } = useLocation();
  const active = (p) => (pathname === p ? "headerButton headerButtonActive" : "headerButton");

  return (
    <header className="fixedHeader">
      {/* Add both classes:
         - siteHeaderBar--blend = text blends with bg
         - siteHeaderBar--ghost = very low visibility until hover/focus */}
      <nav className="siteHeaderBar siteHeaderBar--blend siteHeaderBar--ghost">
        <Link to="/home" className={active("/home")}>Try the Toolkit</Link>
        <Link to="/about" className={active("/about")}>About</Link>
        <Link to="/download" className={active("/download")}>Downloads</Link>
      </nav>
    </header>
  );
}