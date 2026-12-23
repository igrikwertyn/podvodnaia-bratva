import PageHead from "../components/PageHead";
import { EXPERIMENT } from "../content";

export default function Experiment() {
  return (
    <>
      <PageHead
        eyebrow="Практический опыт"
        title={EXPERIMENT.title}
        lead={<><strong>Цель:</strong> {EXPERIMENT.goal}</>}
      />
      <section className="container narrow">
        <div className="card experiment">
          <h2>Что понадобится:</h2>
          <p className="big-text">{EXPERIMENT.materials}</p>
          <h2>Пошаговая инструкция:</h2>
          <ol className="facts big-text">
            {EXPERIMENT.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <p className="experiment__safety big-text">
            <strong>Правило безопасности:</strong> {EXPERIMENT.safety}
          </p>
        </div>
      </section>
    </>
  );
}
