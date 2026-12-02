import { useEffect, useMemo, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { NAV, SEARCH_INDEX, SITE } from "../content";
import { cdn } from "../img";

const normalize = (s: string) => s.toLowerCase().replace(/ё/g, "е");

function snippet(text: string, query: string) {
  const i = normalize(text).indexOf(query);
  if (i < 0) return text.slice(0, 90) + (text.length > 90 ? "…" : "");
  const start = Math.max(0, i - 30);
  return (start > 0 ? "…" : "") + text.slice(start, start + 100) + (start + 100 < text.length ? "…" : "");
}

function Search({ onDone }: { onDone: () => void }) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => inputRef.current?.focus(), []);

  const q = normalize(query.trim());
  const results = useMemo(() => {
    if (q.length < 2) return [];
    const words = q.split(/\s+/);
    return SEARCH_INDEX.filter((item) => {
      const hay = normalize(`${item.title} ${item.text}`);
      return words.every((w) => hay.includes(w));
    }).slice(0, 8);
  }, [q]);

  const go = (to: string) => {
    navigate(to);
    onDone();
  };

  return (
    <div className="search" role="search">
      <div className="search__box">
        <span aria-hidden="true">🔍</span>
        <input
          ref={inputRef}
          type="search"
          value={query}
          placeholder="Найти рыбу или факт… например, «медуза»"
          aria-label="Поиск по блогу"
          onChange={(e) => {
            setQuery(e.target.value);
            setActive(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onDone();
            if (e.key === "ArrowDown") setActive((a) => Math.min(a + 1, results.length - 1));
            if (e.key === "ArrowUp") setActive((a) => Math.max(a - 1, 0));
            if (e.key === "Enter" && results[active]) go(results[active].to);
          }}
        />
        <button type="button" className="search__close" onClick={onDone} aria-label="Закрыть поиск">
          ✕
        </button>
      </div>
      {q.length >= 2 && (
        <ul className="search__results">
          {results.length === 0 && <li className="search__empty">Ничего не нашлось. Попробуй другое слово 🐚</li>}
          {results.map((r, i) => (
            <li key={r.to + r.title}>
              <button
                type="button"
                className={i === active ? "is-active" : ""}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r.to)}
              >
                <span className="search__section">{r.section}</span>
                <strong>{r.title}</strong>
                <span className="search__snippet">{snippet(r.text, q.split(/\s+/)[0])}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMenuOpen(false), [location.pathname, location.hash]);

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="logo" aria-label={`${SITE.name} — на главную`}>
          <img src={cdn("/img/mascot.png", 96)} alt="" width={44} height={44} />
          <span>
            <strong>{SITE.name}</strong>
            <small>блог о подводном мире</small>
          </span>
        </Link>

        <nav className={`nav ${menuOpen ? "is-open" : ""}`} aria-label="Рубрики блога">
          {NAV.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className="nav__link">
              <span aria-hidden="true">{item.icon}</span> {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="header__actions">
          <button
            type="button"
            className="icon-btn"
            onClick={() => setSearchOpen((v) => !v)}
            aria-expanded={searchOpen}
            aria-label="Поиск"
          >
            🔍
          </button>
          <button
            type="button"
            className="icon-btn burger"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-label="Меню"
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>
      {searchOpen && <Search onDone={() => setSearchOpen(false)} />}
    </header>
  );
}
