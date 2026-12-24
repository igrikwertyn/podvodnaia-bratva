import { Link } from "react-router-dom";
import Bubbles from "../components/Bubbles";
import DidYouKnow from "../components/DidYouKnow";
import Wave from "../components/Wave";
import { AUTHOR, COMIC_STORY, FISH, SITE } from "../content";
import { cdn, srcSet } from "../img";

const SECTIONS = [
  {
    to: "/top-5#cartoon",
    title: "Тимка и агент рифа",
    text: "Отправляйся с Тимкой и Пиксом на коралловый риф.",
    image: "/img/seahorse.png",
    tag: "Смотреть мультфильм",
  },
  {
    to: "/top-5",
    title: "Топ-5 удивительных рыб",
    text: "Видео-обзор и карточки про самых необычных жителей океана.",
    image: "/img/anglerfish.png",
    tag: "Смотреть видео",
  },
  {
    to: "/comic",
    title: COMIC_STORY.title,
    text: COMIC_STORY.description,
    image: COMIC_STORY.image,
    tag: "Листать комикс",
  },
  {
    to: "/quiz",
    title: "Проверь себя",
    text: "8 вопросов по материалам блога. Сколько звёзд соберёшь ты?",
    image: "/img/pufferfish.png",
    tag: "Пройти тест",
  },
  {
    to: "/experiment",
    title: "Тест на плавучесть",
    text: "Проведи опыт с водой, ракушками и пластиком.",
    image: "/img/seahorse.png",
    tag: "Провести опыт",
  },
  {
    to: "/about",
    title: "О проекте",
    text: "Кто пишет этот блог и как отправить автору письмо.",
    image: AUTHOR.image,
    tag: "Написать автору",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <img
          className="hero__bg"
          src={cdn("/img/hero.png", 1600)}
          srcSet={srcSet("/img/hero.png", [800, 1200, 1600, 2000])}
          sizes="100vw"
          alt="Подводный мир: солнечные лучи, кораллы, рыбки и осьминожка"
          fetchPriority="high"
        />
        <div className="hero__shade" />
        <Bubbles />
        <div className="hero__content container">
          <p className="eyebrow">Привет, юный исследователь! 👋</p>
          <h1>{SITE.name}</h1>
          <p className="hero__lead">
            Блог о самых необычных обитателях Мирового океана. Короткие рассказы, видео, комикс и тест — для
            школьников, родителей и учителей.
          </p>
          <div className="hero__cta">
            <Link to="/top-5" className="btn btn--sand btn--big">
              🐠 Начать погружение
            </Link>
            <Link to="/quiz" className="btn btn--ghost btn--big">
              ⭐ Проверить себя
            </Link>
          </div>
        </div>
        <Wave className="hero__wave" />
      </section>

      <section className="container greet">
        <div className="greet__card card">
          <img src={cdn(AUTHOR.image, 480)} alt="Аня — автор блога, в океанариуме" width={240} height={320} />
          <div>
            <h2>Слово автора</h2>
            <p className="big-text">{AUTHOR.greeting.opening}</p>
            <p className="big-text">
              {AUTHOR.greeting.introStart}<strong>«{SITE.name}»</strong>{AUTHOR.greeting.introEnd}
            </p>
            {AUTHOR.greeting.paragraphs.map((paragraph) => (
              <p className="big-text" key={paragraph}>{paragraph}</p>
            ))}
            <p className="greet__sign">— {AUTHOR.name}, {AUTHOR.role}</p>
          </div>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Куда поплывём?</h2>
        <div className="sections-grid">
          {SECTIONS.map((s) => (
            <Link key={s.to} to={s.to} className="section-card">
              <img src={cdn(s.image, 640)} alt="" loading="lazy" />
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
                <span className="section-card__tag">{s.tag} →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="depth-strip">
        <Wave className="depth-strip__wave" flip />
        <div className="container">
          <h2 className="section-title section-title--light">Сегодня в выпуске</h2>
          <ol className="fish-strip">
            {FISH.map((f) => (
              <li key={f.id}>
                <Link to={`/top-5#${f.id}`}>
                  <img src={cdn(f.image, 360)} alt="" loading="lazy" />
                  <span className="fish-strip__rank">{f.rank}</span>
                  <strong>{f.name}</strong>
                  <small>{f.depth}</small>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <Wave className="depth-strip__wave depth-strip__wave--bottom" />
      </section>

      <section className="container">
        <DidYouKnow />
      </section>

    </>
  );
}
