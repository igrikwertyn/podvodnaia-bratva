import Bubbles from "./Bubbles";
import Wave from "./Wave";

export default function PageHead({ eyebrow, title, lead }: { eyebrow: string; title: string; lead: string }) {
  return (
    <section className="page-head">
      <Bubbles />
      <div className="container page-head__inner">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="page-head__lead">{lead}</p>
      </div>
      <Wave className="page-head__wave" />
    </section>
  );
}
