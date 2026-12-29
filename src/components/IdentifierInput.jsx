
import {
    ArrowRight,
    ListChecks,
    Trash2,
    FlaskConical,
  } from "lucide-react";
  
  const EXAMPLES = [
    "L17110MH1973PLC019786",
    "U72200KA2020PTC123456",
    "AAA-1234",
    "U72200DL2022OPC123456",
    "X72200MH2020PTC123456",
    "U72200ZZ2020PTC123456",
    "AAA1234",
  ].join("\n");
  
  export default function IdentifierInput({
    input,
    setInput,
    onCheck,
    onClear,
  }) {
    const count = input
      .split(/\r\n|\n|\r/)
      .filter((line) => line.trim()).length;
  
    return (
      <section className="panel input-panel">
        <div className="section-heading">
          <div className="icon-box">
            <ListChecks size={22} />
          </div>
          <div>
            <h2>Check identifiers</h2>
            <p>Enter one CIN or LLPIN per line.</p>
          </div>
        </div>
  
        <div className="input-toolbar">
          <label htmlFor="identifiers">
            Corporate identifiers
          </label>
  
          <button
            className="text-button"
            onClick={() => setInput(EXAMPLES)}
          >
            <FlaskConical size={15} />
            Load examples
          </button>
        </div>
  
        <textarea
          id="identifiers"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            "L17110MH1973PLC019786\nAAA-1234\nU72200KA2020PTC123456"
          }
          spellCheck={false}
          autoCapitalize="characters"
          autoComplete="off"
          aria-describedby="input-help"
        />
  
        <div className="input-footer">
          <span id="input-help" className="muted">
            {count.toLocaleString()} identifier
            {count !== 1 ? "s" : ""} entered
          </span>
  
          <div className="button-group">
            <button
              className="button secondary"
              onClick={onClear}
              disabled={!input}
            >
              <Trash2 size={16} />
              Clear
            </button>
  
            <button
              className="button primary"
              onClick={onCheck}
              disabled={count === 0}
            >
              Check identifiers
              <ArrowRight size={17} />
            </button>
          </div>
        </div>
      </section>
    );
  }
  