import { Link } from "react-router-dom";
import { cdn } from "../img";

export default function NotFound() {
  return (
    <section className="container not-found">
      <img src={cdn("/img/blobfish.png", 480)} alt="Растерянная рыба-капля" width={240} />
      <h1>Ой, такой страницы нет</h1>
      <p>Кажется, мы заплыли слишком глубоко. Давай вернёмся наверх!</p>
      <Link to="/" className="btn btn--big">На главную</Link>
    </section>
  );
}
