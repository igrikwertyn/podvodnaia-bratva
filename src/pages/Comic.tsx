import { Link } from "react-router-dom";
import PageHead from "../components/PageHead";
import { COMIC_STORY } from "../content";
import { cdn } from "../img";

export default function Comic() {
  const image = cdn(COMIC_STORY.image, 896);
  return (
    <>
      <PageHead eyebrow="Обучающий комикс" title={COMIC_STORY.title} lead={COMIC_STORY.description} />
      <section className="container comic-reader" aria-label="Читать комикс">
        <div className="comic-reader__toolbar">
          <span>📖 {COMIC_STORY.subtitle}</span>
          <a className="btn btn--small btn--outline" href={image} target="_blank" rel="noreferrer">Открыть крупнее ↗</a>
        </div>
        <figure className="comic-reader__sheet">
          <a href={image} target="_blank" rel="noreferrer" aria-label="Открыть комикс в полном размере">
            <img src={image} alt={COMIC_STORY.alt} width={896} height={1200} fetchPriority="high" />
          </a>
          <figcaption>{COMIC_STORY.caption}</figcaption>
        </figure>
        <div className="comic__end card">
          <p className="big-text">{COMIC_STORY.ending}</p>
          <Link to="/top-5#seahorse" className="btn btn--sand">Ещё о морском коньке →</Link>
        </div>
      </section>
    </>
  );
}
