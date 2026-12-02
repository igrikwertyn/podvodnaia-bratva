import { useState } from "react";
import { DID_YOU_KNOW } from "../content";
import { cdn } from "../img";

export default function DidYouKnow() {
  const [i, setI] = useState(() => Math.floor(Math.random() * DID_YOU_KNOW.length));
  const [pop, setPop] = useState(0);
  return (
    <div className="dyk">
      <img src={cdn("/img/mascot.png", 240)} alt="Осьминожка Ося" width={120} height={120} className="dyk__mascot" />
      <div className="dyk__bubble" key={pop}>
        <p className="dyk__label">Ося спрашивает: а знаешь ли ты?</p>
        <p className="dyk__text">{DID_YOU_KNOW[i]}</p>
        <button
          type="button"
          className="btn btn--small btn--sand"
          onClick={() => {
            setI((v) => (v + 1 + Math.floor(Math.random() * (DID_YOU_KNOW.length - 1))) % DID_YOU_KNOW.length);
            setPop((p) => p + 1);
          }}
        >
          Ещё факт 🫧
        </button>
      </div>
    </div>
  );
}
