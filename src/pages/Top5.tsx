import { useState } from "react";
import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import VideoPlayer from "../components/VideoPlayer";
import { CARTOON } from "../settings";
import { FISH, VIDEO, type Fish } from "../content";
import { cdn, srcSet } from "../img";

function FishCard({ fish }: { fish: Fish }) {
  const [open, setOpen] = useState(false);
  return (
    <article id={fish.id} className="fish" style={{ ["--accent" as string]: fish.color }}>
      <div className="fish__media">
        <img
          src={cdn(fish.image, 800)}
          srcSet={srcSet(fish.image, [480, 800, 1100])}
          sizes="(max-width: 860px) 100vw, 50vw"
          alt={`${fish.name} — иллюстрация`}
          loading="lazy"
        />
        <span className="fish__rank">№{fish.rank}</span>
      </div>
      <div className="fish__body">
        <h3>
          {fish.name} <small>{fish.latin}</small>
        </h3>
        <p className="fish__power">✨ {fish.superpower}</p>
        <ul className="chips">
          <li>🌊 Глубина: {fish.depth}</li>
          <li>📏 Размер: {fish.size}</li>
          <li>🗺️ {fish.home}</li>
        </ul>
        <p className="big-text">{fish.intro}</p>
        <button type="button" className="btn btn--small btn--outline" onClick={() => setOpen((v) => !v)} aria-expanded={open}>
          {open ? "Скрыть факты" : "3 удивительных факта 👀"}
        </button>
        {open && (
          <ol className="facts">
            {fish.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ol>
        )}
      </div>
    </article>
  );
}

export default function Top5() {
  return (
    <>
      <PageHead
        eyebrow="Рубрика"
        title="Топ-5 удивительных рыб"
        lead="Посмотри видео-обзор, а потом познакомься с каждой рыбой поближе. Нажимай на кнопки — внутри спрятаны факты!"
      />
      <section id="video" className="container video-section">
        <h2 className="section-title">🎬 {VIDEO.title}</h2>
        <VideoPlayer />
        <p className="muted center">Нажми ▶, чтобы включить видео.</p>
      </section>

      <section id="cartoon" className="container video-section">
        <h2 className="section-title">{CARTOON.title}</h2>
        <VideoPlayer video={CARTOON} />
      </section>

      <section className="container fish-list">
        {FISH.map((f) => (
          <FishCard key={f.id} fish={f} />
        ))}
      </section>

      <section className="container">
        <div className="cta-card">
          <img src={cdn("/img/mascot.png", 240)} alt="" width={110} height={110} />
          <div>
            <h2>Запомнил всех пятерых?</h2>
            <p>Пройди короткий тест и узнай, настоящий ли ты знаток подводного мира.</p>
          </div>
          <Link to="/quiz" className="btn btn--sand btn--big">
            Проверить себя ⭐
          </Link>
        </div>
      </section>

    </>
  );
}
