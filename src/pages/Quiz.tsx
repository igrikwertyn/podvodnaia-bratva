import PageHead from "../components/PageHead";
import { TEST_URL } from "../settings";
import { cdn } from "../img";

export default function Quiz() {
  const isReady = TEST_URL.trim().length > 0;

  return (
    <>
      <PageHead
        eyebrow="Практическая работа"
        title="Проверь себя"
        lead="Пройди тест по материалам блога и узнай, насколько хорошо ты знаешь подводный мир."
      />
      <section className="container narrow quiz">
        <div className="card quiz__intro">
          <img src={cdn("/img/mascot.png", 320)} alt="Осьминожка Ося" width={150} height={150} />
          <h2>Готов к погружению?</h2>
          <p className="big-text">Тест откроется в новой вкладке. После ответа можешь вернуться в блог и продолжить путешествие.</p>
          {isReady ? (
            <a className="btn btn--big btn--sand" href={TEST_URL} target="_blank" rel="noreferrer">
              Открыть тест ↗
            </a>
          ) : (
            <p className="quiz__notice" role="status">
              Ссылка на тест пока добавляется. Автору: вставь адрес Google Form в <code>src/settings.ts</code>.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
