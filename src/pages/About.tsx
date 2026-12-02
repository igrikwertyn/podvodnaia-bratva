import PageHead from "../components/PageHead";
import { AUTHOR, SITE } from "../content";
import { cdn } from "../img";

const TASKS = [
  "Рассказать о самых необычных и удивительных обитателях Мирового океана.",
  "Сделать авторский видео-обзор, чтобы учебный материал можно было увидеть.",
  "Придумать интерактивные элементы — тест и комикс — для закрепления знаний.",
];

const PLANS = [
  { icon: "🌍", title: "Экология", text: "Рубрика о том, как беречь моря и их жителей." },
  { icon: "🗺️", title: "Карта океанов", text: "Интерактивная карта: кто где живёт." },
  { icon: "🎞️", title: "Мультфильм", text: "Анимационный ролик о жизни на дне океана." },
];

export default function About() {
  return (
    <>
      <PageHead
        eyebrow="Рубрика"
        title="О проекте"
        lead={`«${SITE.name}» — учебный блог о подводном мире для младших и средних школьников, их родителей и учителей.`}
      />

      <section className="container about-grid">
        <div className="card">
          <h2>🎯 Цель</h2>
          <p className="big-text">Создать познавательный онлайн-ресурс о подводном мире, где учиться интересно и нескучно.</p>
          <h3>Задачи</h3>
          <ol className="facts">
            {TASKS.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ol>
        </div>
        <div className="card">
          <h2>👧 Для кого</h2>
          <p className="big-text">Для ребят 8–13 лет, а ещё для родителей и учителей, которым нужны наглядные материалы.</p>
          <ul className="chips chips--stack">
            <li>📱 Удобно читать с телефона</li>
            <li>🔤 Крупный шрифт и короткие абзацы</li>
            <li>🎬 Видео, комикс и тест вместо скучного текста</li>
          </ul>
        </div>
      </section>

      <section id="author" className="container">
        <div className="author card">
          <img src={cdn(AUTHOR.image, 480)} alt="Аня — автор блога, в океанариуме" width={240} height={320} />
          <div>
            <p className="eyebrow eyebrow--dark">Об авторе</p>
            <h2>{AUTHOR.name}</h2>
            <p className="muted">{AUTHOR.role}</p>
            <p className="big-text">{AUTHOR.about}</p>
          </div>
        </div>
      </section>

      <section className="container">
        <h2 className="section-title">Скоро в блоге</h2>
        <div className="plans">
          {PLANS.map((p) => (
            <div key={p.title} className="plan">
              <span aria-hidden="true">{p.icon}</span>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </section>

    </>
  );
}
