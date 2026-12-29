
import { useState } from "react";
import {
  ShieldCheck,
  LockKeyhole,
  Info,
  Zap,
} from "lucide-react";

import IdentifierInput from "./components/IdentifierInput.jsx";
import Results from "./components/Results.jsx";
import CinBreakdown from "./components/CinBreakdown.jsx";
import { validateBatch } from "./utils/validator.js";
import "./App.css";

export default function App() {
  const [input, setInput] = useState("");
  const [results, setResults] = useState(null);
  const [checkedInput, setCheckedInput] = useState("");
  const [runId, setRunId] = useState(0);

  function handleCheck() {
    setResults(validateBatch(input));
    setCheckedInput(input);
    setRunId((previous) => previous + 1);
  }

  function handleClear() {
    setInput("");
    setResults(null);
    setCheckedInput("");
  }

  const isStale =
    results !== null && input !== checkedInput;

  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <div className="brand">
            <div className="brand-icon">
              <ShieldCheck size={25} />
            </div>
            <div>
              <strong>CIN Checker</strong>
              <span>Corporate identity tools</span>
            </div>
          </div>

          <div className="privacy-label">
            <LockKeyhole size={15} />
            Private by design
          </div>
        </div>
      </header>

      <main className="container">
        <section className="hero">
          <div className="hero-label">
            <Zap size={14} />
            CORPORATE COMPLIANCE UTILITY
          </div>

          <h1>Decode corporate identities.</h1>

          <p>
            Validate Indian CINs and LLPINs in seconds.
            Understand company types, listing status,
            registration states and incorporation years
            in one place.
          </p>
        </section>
          <p className="validation-scope">
            Format checking only — does not verify live MCA records.
          </p>
        <div className="workspace">
          <IdentifierInput
            input={input}
            setInput={setInput}
            onCheck={handleCheck}
            onClear={handleClear}
          />

          <CinBreakdown />
        </div>

        {isStale && (
          <div className="notice stale-notice" role="status">
            <Info size={19} />
            <span>
              Your input has changed. Check identifiers
              again to update the results below.
            </span>
          </div>
        )}

        <Results key={runId} results={results} />

        <div className="notice">
          <Info size={20} />
          <div>
            <strong>Format validation, not MCA verification</strong>
            <p>
              This tool decodes identifiers based on their
              structure and reference code mappings.
              A valid format does not confirm that a company
              exists, is active or is currently registered.
              Verify official records with the{" "}
              <a
                href="https://www.mca.gov.in/"
                target="_blank"
                rel="noreferrer"
              >
                Ministry of Corporate Affairs
              </a>.
            </p>
          </div>
        </div>
      </main>

      <footer className="site-footer">
        <div>
          <strong>CIN Checker</strong>
          <p>Built for clarity, accuracy and simplicity.</p>
        </div>

        <span>
          Independent utility · FileSure take-home project
        </span>
      </footer>
    </div>
  );
}
