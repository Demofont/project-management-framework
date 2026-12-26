import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./app.css";

export default function Home() {
  useEffect(() => { document.title = "MindsCraft"; }, []);
  return (
    <main className="home">
      <div className="home-inner">
        <h1>MindsCraft</h1>
        <p className="lede">Two working canvases: one for the business model, one for the systems around it.</p>
        <div className="cards">
          <Link className="card" to="/canvas">
            <div className="kicker">Live board</div>
            <h2>Live Business Canvas</h2>
            <p>The nine-block poster as a control-room panel. Notes, a colour key, validation, and a monthly net. A Lean Canvas is there when the idea is still unproven.</p>
            <div className="go">Open canvas</div>
          </Link>
          <Link className="card" to="/design">
            <div className="kicker">Night blueprint</div>
            <h2>DesignNode</h2>
            <p>A progressive typing sheet. ArchiMate, BPMN, and the business model are type packs. Double-click a node to open a model written in another language.</p>
            <div className="go">Open sheet</div>
          </Link>
        </div>
      </div>
    </main>
  );
}
