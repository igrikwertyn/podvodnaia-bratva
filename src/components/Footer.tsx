import { Link } from "react-router-dom";
import { AUTHOR, NAV, SITE } from "../content";
import Wave from "./Wave";

export default function Footer() {
  return (
    <footer className="footer">
      <Wave className="footer__wave" />
      <div className="footer__inner">
        <div>
          <p className="footer__brand">{SITE.name}</p>
          <p>{SITE.tagline}. Автор — {AUTHOR.name}.</p>
        </div>
        <nav aria-label="Рубрики в подвале">
          {NAV.map((n) => (
            <Link key={n.to} to={n.to}>
              {n.label}
            </Link>
          ))}
        </nav>
      </div>
      <p className="footer__note">Иллюстрации нарисованы специально для блога · {new Date().getFullYear()}</p>
    </footer>
  );
}
