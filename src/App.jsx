import { useMemo, useState } from "react";
import { RULES } from "./rules";
import "./App.css";

function roundSmart(n) {
  const rounded = Math.round(n * 100) / 100;
  return Number.isInteger(rounded) ? rounded : rounded;
}

export default function App() {
  const [typeId, setTypeId] = useState(RULES[0].id);
  const [dimension, setDimension] = useState("width"); // width | height
  const [knownId, setKnownId] = useState(RULES[0].width[0].id);
  const [input, setInput] = useState("");

  const selectedType = useMemo(
    () => RULES.find((r) => r.id === typeId),
    [typeId]
  );

  const options = selectedType[dimension];

  useMemo(() => {
    const next = options?.[0]?.id;
    if (next && !options.some((o) => o.id === knownId)) setKnownId(next);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typeId, dimension]);

  const selectedOption = options.find((o) => o.id === knownId);

  const parsed = input === "" ? null : Number(String(input).replace(",", "."));
  const validNumber = parsed !== null && !Number.isNaN(parsed);

  const jr = validNumber ? parsed + selectedOption.offset : null;

  const explanation =
    validNumber && jr !== null
      ? `JR = ${parsed} ${selectedType.unit} ${selectedOption.offset >= 0 ? "+" : "-"} ${Math.abs(
          selectedOption.offset
        )} = ${roundSmart(jr)} ${selectedType.unit}`
      : "";

  return (
    <div className="page">
      <div className="card">
        <h1>Kalkulačka jmenovitých rozměrů</h1>
        <p className="muted">
          Vyber typ, co znáš, zadej hodnotu — a dostaneš jmenovitý rozměr (JR).
        </p>

        <div className="grid">
          <div>
            <label>1) Typ dveří</label>
            <select value={typeId} onChange={(e) => setTypeId(e.target.value)}>
              {RULES.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>2) Počítám</label>
            <div className="row">
              <button
                className={dimension === "width" ? "btn active" : "btn"}
                onClick={() => setDimension("width")}
                type="button"
              >
                Šířka
              </button>
              <button
                className={dimension === "height" ? "btn active" : "btn"}
                onClick={() => setDimension("height")}
                type="button"
              >
                Výška
              </button>
            </div>
          </div>

          <div>
            <label>3) Co znáš za rozměr?</label>
            <select value={knownId} onChange={(e) => setKnownId(e.target.value)}>
              {options.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label>4) Zadej hodnotu ({selectedType.unit})</label>
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="např. 90"
              inputMode="decimal"
            />
            <div className="hint muted">Můžeš psát i s čárkou (např. 202,5).</div>
          </div>
        </div>

        <div className="result">
          <div className="muted">Výsledek</div>
          <div className="big">
            {jr === null ? "—" : `${roundSmart(jr)} ${selectedType.unit}`}
          </div>
          <div className="muted">Jmenovitý rozměr (JR)</div>

          {explanation && <div className="explain">{explanation}</div>}

          {!validNumber && input !== "" && (
            <div className="warn">Zadej prosím číslo (např. 90 nebo 202,5).</div>
          )}
        </div>
      </div>
    </div>
  );
}
