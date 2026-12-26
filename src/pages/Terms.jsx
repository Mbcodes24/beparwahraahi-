import { sections } from "./TermsData";
import "./Terms.css";

const go = (id) => document.getElementById(id)?.scrollIntoView();

function Block({ block }) {
  if (block.rows) {
    const [head, ...rows] = block.rows;
    return (
      <div className="terms-table">
        <table>
          <thead>
            <tr>{head.map((c, i) => <th key={i}>{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>{r.map((c, j) => <td key={j}>{c}</td>)}</tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const [text, ...bullets] = block.p.split("•").map((t) => t.trim());
  const clause = text.match(/^(\d+\.\d+)\s+(.*)$/);

  return (
    <>
      {text && (
        <p>
          {clause ? <><strong>{clause[1]}</strong> {clause[2]}</> : text}
        </p>
      )}
      {bullets.length > 0 && (
        <ul>{bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
      )}
    </>
  );
}

export default function Terms() {
  return (
    <main className="terms-page">
      <header>
        <h1>Tour Policies, Terms &amp; Conditions</h1>
        <p>Beparwah Raahi, version 2.0, updated 23 December 2026</p>
        <p>
          These policies apply to every trip organised by BEPARWAH RAAHI.
          Please read them before you book. They explain what you pay, what you
          get back if plans change, and how we keep trips safe and fair.
        </p>
      </header>

      <nav aria-label="Contents">
        <h2>Contents</h2>
        <ul>
          {sections.map((s, i) => (
            <li key={s.title}>
              <button type="button" onClick={() => go(`part-${i + 1}`)}>
                {s.title}
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {sections.map((s, i) => (
        <section key={s.title} id={`part-${i + 1}`}>
          <h2>{s.title}</h2>
          {s.blocks.map((b, j) => <Block key={j} block={b} />)}
        </section>
      ))}
    </main>
  );
}